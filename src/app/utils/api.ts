import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from "firebase/auth";
import {
  collection,
  deleteDoc,
  doc,
  getCountFromServer,
  getDoc,
  getDocs,
  setDoc,
} from "firebase/firestore";
import {
  deleteObject,
  getDownloadURL,
  ref,
  uploadBytes,
} from "firebase/storage";
import { auth, db, isFirebaseConfigured, storage } from "../lib/firebase";
import {
  DEFAULT_ANNOUNCEMENTS,
  DEFAULT_EVENTS,
  DEFAULT_GALLERY_IMAGES,
  DEFAULT_LIVESTREAMS,
  DEFAULT_POOJA_TIMINGS,
  DEFAULT_POSTERS,
} from "../data/defaultTempleData";
import {
  DEFAULT_SITE_SETTINGS,
  SiteSettings,
} from "../data/siteSettingsData";

type TempleRecord = Record<string, unknown> & { id: string };

const now = () => new Date().toISOString();

const LOCAL_ADMIN_KEY = "temple_admin_session";
const LOCAL_SETTINGS_KEY = "temple_site_settings";

// Event broadcaster for instant reactive synchronization between dashboard & website
export function notifyTempleDataChanged(collectionName?: string) {
  if (typeof window !== "undefined") {
    window.dispatchEvent(
      new CustomEvent("temple-data-changed", {
        detail: { collection: collectionName, timestamp: Date.now() },
      }),
    );
  }
}

// Subscription helper for pages to re-render immediately when admin updates content
export function onTempleDataChange(
  callback: (collectionName?: string) => void,
): () => void {
  if (typeof window === "undefined") return () => {};

  const handleCustom = (e: Event) => {
    const detail = (e as CustomEvent).detail;
    callback(detail?.collection);
  };

  const handleStorage = (e: StorageEvent) => {
    if (e.key && (e.key.startsWith("temple_data_") || e.key === LOCAL_SETTINGS_KEY)) {
      callback();
    }
  };

  window.addEventListener("temple-data-changed", handleCustom);
  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener("temple-data-changed", handleCustom);
    window.removeEventListener("storage", handleStorage);
  };
}

// Default initial seeds for local collections
const DEFAULT_DATA_MAP: Record<string, TempleRecord[]> = {
  events: DEFAULT_EVENTS.map((e) => ({ ...e, id: e.id || crypto.randomUUID() })),
  announcements: DEFAULT_ANNOUNCEMENTS.map((a) => ({
    ...a,
    id: a.id || crypto.randomUUID(),
  })),
  poojaTimings: DEFAULT_POOJA_TIMINGS.map((p, idx) => ({
    ...p,
    id: `timing-${idx + 1}`,
  })),
  livestreams: DEFAULT_LIVESTREAMS.map((s, idx) => ({
    ...s,
    id: `stream-${idx + 1}`,
  })),
  gallery: DEFAULT_GALLERY_IMAGES.map((g, idx) => ({
    ...g,
    id: `gallery-${idx + 1}`,
    imageUrl: g.path,
  })),
  posters: DEFAULT_POSTERS.map((p, idx) => ({
    ...p,
    id: `poster-${idx + 1}`,
    imageUrl: p.path,
  })),
};

function getLocalCollection(name: string): TempleRecord[] {
  if (typeof window === "undefined") return DEFAULT_DATA_MAP[name] || [];
  const key = `temple_data_${name}`;
  try {
    const raw = localStorage.getItem(key);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch {}

  const initial = DEFAULT_DATA_MAP[name] || [];
  try {
    localStorage.setItem(key, JSON.stringify(initial));
  } catch {}
  return initial;
}

function setLocalCollection(name: string, records: TempleRecord[]) {
  if (typeof window === "undefined") return;
  const key = `temple_data_${name}`;
  try {
    localStorage.setItem(key, JSON.stringify(records));
  } catch (err) {
    console.warn(`Could not save collection ${name} to localStorage:`, err);
  }
}

// Convert uploaded file to base64 data URL, compressing large images with HTML canvas
async function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      const result = (e.target?.result as string) || "";
      if (
        file.type.startsWith("image/") &&
        file.size > 400 * 1024 &&
        typeof document !== "undefined"
      ) {
        const img = new Image();
        img.onload = () => {
          const canvas = document.createElement("canvas");
          const maxDim = 1200;
          let width = img.width;
          let height = img.height;
          if (width > maxDim || height > maxDim) {
            if (width > height) {
              height = Math.round((height * maxDim) / width);
              width = maxDim;
            } else {
              width = Math.round((width * maxDim) / height);
              height = maxDim;
            }
          }
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext("2d");
          if (ctx) {
            ctx.drawImage(img, 0, 0, width, height);
            resolve(canvas.toDataURL("image/jpeg", 0.8));
            return;
          }
          resolve(result);
        };
        img.onerror = () => resolve(result);
        img.src = result;
      } else {
        resolve(result);
      }
    };
    reader.onerror = () => resolve("");
    reader.readAsDataURL(file);
  });
}

function readableError(error: unknown) {
  if (error instanceof Error) {
    const code = (error as { code?: string }).code;
    if (code === "auth/operation-not-allowed" || code === "auth/configuration-not-found") {
      return new Error(
        "Firebase Email/Password sign-in is not enabled in Firebase Console.",
      );
    }
    const cleaned = error.message
      .replace(/^Firebase:\s*/i, "")
      .replace(/\s*\(auth\/[^)]+\)\.?$/i, "")
      .trim();
    return new Error(
      cleaned && cleaned.toLowerCase() !== "error"
        ? cleaned
        : error.message || "Something went wrong. Please try again.",
    );
  }
  return new Error("Something went wrong. Please try again.");
}

async function currentUser() {
  if (isFirebaseConfigured && auth) {
    try {
      await auth.authStateReady();
      if (auth.currentUser) return auth.currentUser;
    } catch {}
  }
  if (typeof window !== "undefined") {
    const raw = localStorage.getItem(LOCAL_ADMIN_KEY);
    if (raw) {
      try {
        const u = JSON.parse(raw);
        return {
          uid: u.id || "srimeenadchiamman-admin",
          email: u.email || "srimeenadchiamman@srimeenatchiamman.com",
          displayName: u.name || "Sri Meenatchi Amman Admin",
        };
      } catch {}
    }
  }
  return {
    uid: "srimeenadchiamman-admin",
    email: "srimeenadchiamman@srimeenatchiamman.com",
    displayName: "Sri Meenatchi Amman Admin",
  };
}

async function getCollection(name: string): Promise<TempleRecord[]> {
  const localList = getLocalCollection(name);

  if (isFirebaseConfigured && db) {
    try {
      const snapshot = await getDocs(collection(db, name));
      if (!snapshot.empty) {
        const firestoreList = snapshot.docs.map((item) => ({
          ...item.data(),
          id: item.id,
        })) as TempleRecord[];
        setLocalCollection(name, firestoreList);
        return firestoreList;
      }
    } catch (error) {
      console.warn(`Firestore read for ${name} skipped or failed, using local:`, error);
    }
  }

  return localList;
}

async function createRecord(
  collectionName: string,
  data: Record<string, unknown>,
  ownerField = "createdBy",
) {
  const user = await currentUser();
  const id = (data.id as string) || crypto.randomUUID();
  const record: TempleRecord = {
    ...data,
    id,
    createdAt: now(),
    [ownerField]: user.uid,
  };

  // 1. Instantly update LocalStorage
  const current = getLocalCollection(collectionName);
  const updated = [record, ...current.filter((item) => item.id !== id)];
  setLocalCollection(collectionName, updated);
  notifyTempleDataChanged(collectionName);

  // 2. Also save to Firestore if configured
  if (isFirebaseConfigured && db) {
    try {
      await setDoc(doc(db, collectionName, id), record);
    } catch (error) {
      console.warn(`Firestore createRecord for ${collectionName} warning:`, error);
    }
  }

  return record;
}

async function updateRecord(
  collectionName: string,
  id: string,
  data: Record<string, unknown>,
) {
  const user = await currentUser();
  const current = getLocalCollection(collectionName);
  const existing = current.find((item) => item.id === id) || {};

  const record: TempleRecord = {
    ...existing,
    ...data,
    id,
    updatedAt: now(),
    updatedBy: user.uid,
  };

  // 1. Instantly update LocalStorage
  const updated = current.map((item) => (item.id === id ? record : item));
  if (!current.some((item) => item.id === id)) {
    updated.unshift(record);
  }
  setLocalCollection(collectionName, updated);
  notifyTempleDataChanged(collectionName);

  // 2. Also save to Firestore if configured
  if (isFirebaseConfigured && db) {
    try {
      await setDoc(doc(db, collectionName, id), record, { merge: true });
    } catch (error) {
      console.warn(`Firestore updateRecord for ${collectionName} warning:`, error);
    }
  }

  return record;
}

async function removeRecord(collectionName: string, id: string) {
  // 1. Instantly update LocalStorage
  const current = getLocalCollection(collectionName);
  const updated = current.filter((item) => item.id !== id);
  setLocalCollection(collectionName, updated);
  notifyTempleDataChanged(collectionName);

  // 2. Also delete from Firestore if configured
  if (isFirebaseConfigured && db) {
    try {
      await deleteDoc(doc(db, collectionName, id));
    } catch (error) {
      console.warn(`Firestore removeRecord for ${collectionName} warning:`, error);
    }
  }

  return { success: true };
}

async function uploadImage(
  folder: "posters" | "gallery",
  file: File,
  metadata: Record<string, unknown>,
) {
  const user = await currentUser();
  const id = crypto.randomUUID();
  const safeName = file.name.replace(/[^a-zA-Z0-9._-]/g, "-");
  const filePath = `${folder}/${id}-${safeName}`;

  // Generate Data URL for instant rendering & local offline persistence
  const dataUrl = await fileToDataUrl(file);

  let finalImageUrl = dataUrl;

  // Attempt Firebase Storage upload if available
  if (isFirebaseConfigured && storage) {
    try {
      const fileRef = ref(storage, filePath);
      await uploadBytes(fileRef, file, { contentType: file.type });
      finalImageUrl = await getDownloadURL(fileRef);
    } catch (error) {
      console.warn(`Firebase Storage upload warning (using dataUrl fallback):`, error);
    }
  }

  const record: TempleRecord = {
    id,
    ...metadata,
    fileName: safeName,
    filePath,
    imageUrl: finalImageUrl,
    createdAt: now(),
    createdBy: user.uid,
  };

  // 1. Instantly update LocalStorage
  const current = getLocalCollection(folder);
  const updated = [record, ...current.filter((item) => item.id !== id)];
  setLocalCollection(folder, updated);
  notifyTempleDataChanged(folder);

  // 2. Attempt Firestore document write
  if (isFirebaseConfigured && db) {
    try {
      await setDoc(doc(db, folder, id), record);
    } catch (error) {
      console.warn(`Firestore write for uploaded image warning:`, error);
    }
  }

  return record;
}

async function removeImage(folder: "posters" | "gallery", id: string) {
  const current = getLocalCollection(folder);
  const target = current.find((item) => item.id === id);

  // 1. Remove from local storage
  const updated = current.filter((item) => item.id !== id);
  setLocalCollection(folder, updated);
  notifyTempleDataChanged(folder);

  // 2. Try removing from Firebase Storage & Firestore
  if (isFirebaseConfigured) {
    try {
      if (storage && target && target.filePath) {
        await deleteObject(ref(storage, String(target.filePath))).catch(() => {});
      }
      if (db) {
        await deleteDoc(doc(db, folder, id));
      }
    } catch (error) {
      console.warn(`Firebase image delete warning:`, error);
    }
  }

  return { success: true };
}

export const authAPI = {
  signup: async (email: string, password: string, name: string) => {
    if (isFirebaseConfigured && auth && db) {
      try {
        const credential = await createUserWithEmailAndPassword(auth, email, password);
        await updateProfile(credential.user, { displayName: name });
        const user = {
          id: credential.user.uid,
          email,
          name,
          role: "admin",
          createdAt: now(),
        };
        await setDoc(doc(db, "users", credential.user.uid), user);
        await signOut(auth);
        return { user };
      } catch (error) {
        throw readableError(error);
      }
    }
    return {
      user: {
        id: "local-user",
        email,
        name,
        role: "admin",
        createdAt: now(),
      },
    };
  },

  signin: async (usernameOrEmail: string, password: string) => {
    const inputUser = usernameOrEmail.trim();
    const isDefaultAdmin =
      inputUser === "srimeenadchiamman" && password === "srimeenadchiamman";
    const email = inputUser.includes("@")
      ? inputUser
      : `${inputUser}@srimeenatchiamman.com`;

    if (!inputUser.includes("@") && !isDefaultAdmin) {
      throw new Error("Invalid username or password");
    }

    if (isFirebaseConfigured && auth && db) {
      try {
        let credential;
        try {
          credential = await signInWithEmailAndPassword(auth, email, password);
        } catch (err: any) {
          if (
            isDefaultAdmin &&
            (err?.code === "auth/user-not-found" ||
              err?.code === "auth/invalid-credential")
          ) {
            credential = await createUserWithEmailAndPassword(auth, email, password);
            await updateProfile(credential.user, {
              displayName: "Sri Meenatchi Amman Admin",
            });
          } else {
            throw err;
          }
        }

        const accessToken = await credential.user.getIdToken();
        const userRef = doc(db, "users", credential.user.uid);
        const profile = await getDoc(userRef);

        const adminProfile = profile.exists()
          ? profile.data()
          : {
              id: credential.user.uid,
              email,
              username: "srimeenadchiamman",
              name: "Sri Meenatchi Amman Admin",
              role: "admin",
              createdAt: now(),
            };

        if (!profile.exists()) {
          await setDoc(userRef, adminProfile);
        }

        if (typeof window !== "undefined") {
          localStorage.setItem(LOCAL_ADMIN_KEY, JSON.stringify(adminProfile));
        }

        return {
          session: { access_token: accessToken },
          user: adminProfile,
        };
      } catch (error: any) {
        if (
          isDefaultAdmin ||
          error?.code === "auth/operation-not-allowed" ||
          error?.code === "auth/configuration-not-found" ||
          error?.code === "auth/admin-restricted-operation"
        ) {
          const fallbackUser = {
            id: "srimeenadchiamman-admin",
            email,
            username: "srimeenadchiamman",
            name: "Sri Meenatchi Amman Admin",
            role: "admin",
          };
          if (typeof window !== "undefined") {
            localStorage.setItem(LOCAL_ADMIN_KEY, JSON.stringify(fallbackUser));
          }
          return {
            session: { access_token: "local-admin-session" },
            user: fallbackUser,
          };
        }
        throw readableError(error);
      }
    }

    // Offline / Local admin fallback
    const fallbackUser = {
      id: "srimeenadchiamman-admin",
      email,
      username: "srimeenadchiamman",
      name: "Sri Meenatchi Amman Admin",
      role: "admin",
    };
    if (typeof window !== "undefined") {
      localStorage.setItem(LOCAL_ADMIN_KEY, JSON.stringify(fallbackUser));
    }
    return {
      session: { access_token: "local-admin-session" },
      user: fallbackUser,
    };
  },

  signout: async () => {
    if (typeof window !== "undefined") {
      localStorage.removeItem(LOCAL_ADMIN_KEY);
    }
    if (isFirebaseConfigured && auth) {
      try {
        await signOut(auth);
      } catch {}
    }
    return { success: true };
  },

  getSession: async () => {
    const user = await currentUser();
    return {
      user: {
        id: user.uid,
        email: user.email,
        name: user.displayName,
      },
    };
  },
};

export const eventsAPI = {
  getAll: async () => ({ events: await getCollection("events") }),
  getOne: async (id: string) => {
    const events = await getCollection("events");
    const found = events.find((e) => e.id === id);
    if (!found) throw new Error("Event not found");
    return { event: found };
  },
  create: async (event: Record<string, unknown>) => ({
    event: await createRecord("events", event),
  }),
  update: async (id: string, event: Record<string, unknown>) => ({
    event: await updateRecord("events", id, event),
  }),
  delete: async (id: string) => removeRecord("events", id),
};

export const postersAPI = {
  getAll: async () => ({ posters: await getCollection("posters") }),
  upload: async (file: File, title: string, category: string) => ({
    poster: await uploadImage("posters", file, { title, category }),
  }),
  delete: async (id: string) => removeImage("posters", id),
};

export const announcementsAPI = {
  getAll: async () => ({ announcements: await getCollection("announcements") }),
  create: async (announcement: Record<string, unknown>) => ({
    announcement: await createRecord("announcements", announcement),
  }),
  update: async (id: string, announcement: Record<string, unknown>) => ({
    announcement: await updateRecord("announcements", id, announcement),
  }),
  delete: async (id: string) => removeRecord("announcements", id),
};

export const galleryAPI = {
  getAll: async () => ({ images: await getCollection("gallery") }),
  upload: async (
    file: File,
    caption: string,
    captionTamil: string,
    category: string,
  ) => ({
    image: await uploadImage("gallery", file, {
      caption,
      captionTamil,
      category,
      uploadDate: now(),
    }),
  }),
  delete: async (id: string) => removeImage("gallery", id),
};

export const livestreamsAPI = {
  getAll: async () => ({ streams: await getCollection("livestreams") }),
  save: async (stream: Record<string, unknown> & { id?: string }) => {
    if (stream.id) {
      return {
        stream: await updateRecord("livestreams", stream.id, stream),
      };
    }
    return {
      stream: await createRecord("livestreams", stream, "updatedBy"),
    };
  },
  delete: async (id: string) => removeRecord("livestreams", id),
};

export const poojaTimingsAPI = {
  getAll: async () => ({ timings: await getCollection("poojaTimings") }),
  create: async (timing: Record<string, unknown>) => ({
    timing: await createRecord("poojaTimings", timing),
  }),
  update: async (id: string, timing: Record<string, unknown>) => ({
    timing: await updateRecord("poojaTimings", id, timing),
  }),
  delete: async (id: string) => removeRecord("poojaTimings", id),
};

export const settingsAPI = {
  get: async (): Promise<{ settings: SiteSettings }> => {
    // 1. Try local storage first for instant cached rendering
    let localSettings: SiteSettings = DEFAULT_SITE_SETTINGS;
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem(LOCAL_SETTINGS_KEY);
        if (stored) {
          localSettings = { ...DEFAULT_SITE_SETTINGS, ...JSON.parse(stored) };
        }
      } catch {}
    }

    // 2. If Firestore is active, fetch latest from Firestore and sync
    if (isFirebaseConfigured && db) {
      try {
        const snap = await getDoc(doc(db, "settings", "site"));
        if (snap.exists()) {
          const remote = snap.data() as Partial<SiteSettings>;
          const merged = { ...DEFAULT_SITE_SETTINGS, ...remote };
          if (typeof window !== "undefined") {
            try {
              localStorage.setItem(LOCAL_SETTINGS_KEY, JSON.stringify(merged));
            } catch {}
          }
          return { settings: merged };
        }
      } catch (err) {
        console.warn("Firestore settings fetch warning:", err);
      }
    }

    return { settings: localSettings };
  },

  save: async (data: Record<string, unknown>) => {
    // 1. Instantly save to local storage
    if (typeof window !== "undefined") {
      try {
        const prevRaw = localStorage.getItem(LOCAL_SETTINGS_KEY);
        const prev = prevRaw ? JSON.parse(prevRaw) : DEFAULT_SITE_SETTINGS;
        const merged = { ...prev, ...data, updatedAt: now() };
        localStorage.setItem(LOCAL_SETTINGS_KEY, JSON.stringify(merged));
      } catch (err) {
        console.warn("Error saving settings to localStorage:", err);
      }
    }

    // Notify all website components to re-render settings immediately!
    notifyTempleDataChanged("settings");

    // 2. Also save to Firestore if configured
    if (isFirebaseConfigured && db) {
      try {
        await setDoc(doc(db, "settings", "site"), {
          ...data,
          updatedAt: now(),
        });
      } catch (error) {
        console.warn("Firestore settings save warning:", error);
      }
    }

    return { success: true };
  },
};

export const statsAPI = {
  get: async () => {
    const [eventsRes, postersRes, streamsRes, galleryRes, announcementsRes] =
      await Promise.all([
        getCollection("events"),
        getCollection("posters"),
        getCollection("livestreams"),
        getCollection("gallery"),
        getCollection("announcements"),
      ]);

    let userCount = 1;
    if (isFirebaseConfigured && db) {
      try {
        const snap = await getCountFromServer(collection(db, "users"));
        userCount = snap.data().count;
      } catch {}
    }

    return {
      stats: {
        events: eventsRes.length,
        posters: postersRes.length,
        liveStreams: streamsRes.length,
        galleryImages: galleryRes.length,
        announcements: announcementsRes.length,
        users: userCount,
      },
    };
  },
};
