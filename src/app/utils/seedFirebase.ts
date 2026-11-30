import {
  DEFAULT_ANNOUNCEMENTS,
  DEFAULT_EVENTS,
  DEFAULT_GALLERY_IMAGES,
  DEFAULT_LIVESTREAMS,
  DEFAULT_POOJA_TIMINGS,
  DEFAULT_POSTERS,
} from "../data/defaultTempleData";
import {
  announcementsAPI,
  eventsAPI,
  livestreamsAPI,
  poojaTimingsAPI,
} from "./api";
import { db } from "../lib/firebase";
import { doc, setDoc, getDocs, collection } from "firebase/firestore";

export interface SyncSummary {
  eventsAdded: number;
  announcementsAdded: number;
  poojaTimingsAdded: number;
  livestreamsAdded: number;
  galleryAdded: number;
  postersAdded: number;
  skippedExisting: number;
}

const now = () => new Date().toISOString();

export async function syncAllToFirebase(
  onProgress?: (message: string) => void,
): Promise<SyncSummary> {
  const summary: SyncSummary = {
    eventsAdded: 0,
    announcementsAdded: 0,
    poojaTimingsAdded: 0,
    livestreamsAdded: 0,
    galleryAdded: 0,
    postersAdded: 0,
    skippedExisting: 0,
  };

  onProgress?.("Checking existing records in Firestore...");
  const [
    existingEventsRes,
    existingAnnouncementsRes,
    existingTimingsRes,
    existingStreamsRes,
  ] = await Promise.all([
    eventsAPI.getAll().catch(() => ({ events: [] })),
    announcementsAPI.getAll().catch(() => ({ announcements: [] })),
    poojaTimingsAPI.getAll().catch(() => ({ timings: [] })),
    livestreamsAPI.getAll().catch(() => ({ streams: [] })),
  ]);

  const existingGallerySnap = await getDocs(collection(db, "gallery")).catch(() => null);
  const existingGalleryImages = existingGallerySnap ? existingGallerySnap.docs.map(d => ({ ...d.data(), id: d.id })) : [];

  const existingPostersSnap = await getDocs(collection(db, "posters")).catch(() => null);
  const existingPosters = existingPostersSnap ? existingPostersSnap.docs.map(d => ({ ...d.data(), id: d.id })) : [];

  const existingEventTitles = new Set(
    (existingEventsRes.events || []).map((e: any) => String(e.title || "").trim()),
  );
  const existingAnnouncementTitles = new Set(
    (existingAnnouncementsRes.announcements || []).map((a: any) =>
      String(a.titleTamil || a.title || "").trim(),
    ),
  );
  const existingTimingNames = new Set(
    (existingTimingsRes.timings || []).map((t: any) =>
      String(t.name || "").trim(),
    ),
  );
  const existingStreamUrls = new Set(
    (existingStreamsRes.streams || []).map((s: any) => String(s.url || "").trim()),
  );
  const existingGalleryCaptions = new Set(
    (existingGalleryImages as any[]).map((g: any) =>
      String(g.caption || "").trim(),
    ),
  );
  const existingPosterTitles = new Set(
    (existingPosters as any[]).map((p: any) =>
      String(p.title || "").trim(),
    ),
  );

  // 1. Events / Festivals
  onProgress?.("Saving Festivals & Events to Firestore...");
  for (const event of DEFAULT_EVENTS) {
    if (existingEventTitles.has(event.title.trim())) {
      summary.skippedExisting++;
      continue;
    }
    const { id: _localId, ...payload } = event;
    await eventsAPI.create(payload);
    summary.eventsAdded++;
  }

  // 2. Announcements
  onProgress?.("Saving Announcements to Firestore...");
  for (const announcement of DEFAULT_ANNOUNCEMENTS) {
    if (existingAnnouncementTitles.has(announcement.titleTamil.trim())) {
      summary.skippedExisting++;
      continue;
    }
    const { id: _localId, ...payload } = announcement;
    await announcementsAPI.create(payload);
    summary.announcementsAdded++;
  }

  // 3. Pooja Timings
  onProgress?.("Saving Daily Pooja Timings to Firestore...");
  for (const timing of DEFAULT_POOJA_TIMINGS) {
    if (existingTimingNames.has(timing.name.trim())) {
      summary.skippedExisting++;
      continue;
    }
    await poojaTimingsAPI.create(timing);
    summary.poojaTimingsAdded++;
  }

  // 4. Live Streams
  onProgress?.("Saving Live Stream links to Firestore...");
  for (const stream of DEFAULT_LIVESTREAMS) {
    if (existingStreamUrls.has(stream.url.trim())) {
      summary.skippedExisting++;
      continue;
    }
    await livestreamsAPI.save(stream);
    summary.livestreamsAdded++;
  }

  // 5. Gallery Images (Saved directly into Firestore)
  onProgress?.("Saving Gallery images to Firestore...");
  for (const item of DEFAULT_GALLERY_IMAGES) {
    if (existingGalleryCaptions.has(item.caption.trim())) {
      summary.skippedExisting++;
      continue;
    }
    const docRef = doc(collection(db, "gallery"));
    await setDoc(docRef, {
      id: docRef.id,
      caption: item.caption,
      captionTamil: item.captionTamil,
      category: item.category,
      imageUrl: item.path,
      fileName: item.fileName,
      createdAt: now(),
    });
    summary.galleryAdded++;
  }

  // 6. Posters & Banner Images (Saved directly into Firestore)
  onProgress?.("Saving Posters & Banners to Firestore...");
  for (const poster of DEFAULT_POSTERS) {
    if (existingPosterTitles.has(poster.title.trim())) {
      summary.skippedExisting++;
      continue;
    }
    const docRef = doc(collection(db, "posters"));
    await setDoc(docRef, {
      id: docRef.id,
      title: poster.title,
      category: poster.category,
      imageUrl: poster.path,
      fileName: poster.fileName,
      createdAt: now(),
    });
    summary.postersAdded++;
  }

  onProgress?.("All data & images synced to Firestore successfully!");
  return summary;
}

