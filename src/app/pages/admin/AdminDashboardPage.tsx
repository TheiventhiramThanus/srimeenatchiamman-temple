import { motion } from "motion/react";
import { useState, useEffect } from "react";
import {
  Calendar,
  Image as ImageIcon,
  Radio,
  Images,
  Bell,
  Users,
  Database,
  CheckCircle2,
  Loader2,
  Clock,
  AlertTriangle,
  Copy,
  ArrowRight,
} from "lucide-react";
import { statsAPI, onTempleDataChange } from "../../utils/api";
import { syncAllToFirebase, SyncSummary } from "../../utils/seedFirebase";
import { toast } from "sonner";

export function AdminDashboardPage() {
  const [stats, setStats] = useState({
    events: 0,
    posters: 0,
    liveStreams: 0,
    galleryImages: 0,
    announcements: 0,
    users: 0,
  });
  const [loading, setLoading] = useState(true);
  const [syncing, setSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState("");
  const [lastSync, setLastSync] = useState<SyncSummary | null>(null);
  const [permissionError, setPermissionError] = useState(false);

  const firestoreRulesSnippet = `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function signedIn() { return request.auth != null; }
    function isAdmin() {
      return signedIn()
        && get(/databases/$(database)/documents/users/$(request.auth.uid)).data.role == "admin";
    }
    match /users/{userId} {
      allow create: if signedIn() && request.auth.uid == userId && request.resource.data.role == "admin";
      allow read: if isAdmin();
      allow update: if isAdmin() && request.resource.data.role == resource.data.role;
      allow delete: if false;
    }
    match /{collectionName}/{documentId} {
      allow read: if collectionName in ["events","posters","announcements","gallery","livestreams","poojaTimings"];
      allow write: if isAdmin();
    }
  }
}`;

  const storageRulesSnippet = `rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    function isAdmin() {
      return request.auth != null
        && firestore.get(/databases/(default)/documents/users/$(request.auth.uid)).data.role == "admin";
    }
    match /posters/{fileName} {
      allow read: if true;
      allow create, update: if isAdmin() && request.resource.size < 10 * 1024 * 1024 && request.resource.contentType.matches("image/.*");
      allow delete: if isAdmin();
    }
    match /gallery/{fileName} {
      allow read: if true;
      allow create, update: if isAdmin() && request.resource.size < 10 * 1024 * 1024 && request.resource.contentType.matches("image/.*");
      allow delete: if isAdmin();
    }
  }
}`;

  const copyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copied!`);
  };

  useEffect(() => {
    loadStats();

    const unsubscribe = onTempleDataChange(() => {
      loadStats();
    });

    return unsubscribe;
  }, []);

  const handleSyncAll = async () => {
    setSyncing(true);
    setPermissionError(false);
    setSyncProgress("Starting sync...");
    try {
      const summary = await syncAllToFirebase((msg) => setSyncProgress(msg));
      setLastSync(summary);
      const totalAdded =
        summary.eventsAdded +
        summary.announcementsAdded +
        summary.poojaTimingsAdded +
        summary.livestreamsAdded +
        summary.galleryAdded +
        summary.postersAdded;
      toast.success(
        totalAdded > 0
          ? `Synced ${totalAdded} items & images to Firebase!`
          : "All temple data & images are already in Firebase!",
      );
      await loadStats();
    } catch (error: any) {
      console.error("Error syncing to Firebase:", error);
      const msg = error?.message || "Failed to sync data to Firebase";
      if (msg.toLowerCase().includes("permission")) {
        setPermissionError(true);
      }
      toast.error(msg);
    } finally {
      setSyncing(false);
    }
  };

  const loadStats = async () => {
    try {
      const result = await statsAPI.get();
      setStats(result.stats);
      setPermissionError(false);
    } catch (error: any) {
      console.error("Error loading stats:", error);
      if ((error?.message || "").toLowerCase().includes("permission")) {
        setPermissionError(true);
      }
      toast.error("Failed to load dashboard stats");
    } finally {
      setLoading(false);
    }
  };

  const statsConfig = [
    {
      title: "Total Events",
      titleTamil: "மொத்த நிகழ்வுகள்",
      value: stats.events.toString(),
      icon: Calendar,
      color: "bg-blue-500",
    },
    {
      title: "Total Posters",
      titleTamil: "மொத்த சுவரொட்டிகள்",
      value: stats.posters.toString(),
      icon: ImageIcon,
      color: "bg-green-500",
    },
    {
      title: "Live Streams",
      titleTamil: "நேரடி ஒளிபரப்புகள்",
      value: stats.liveStreams.toString(),
      icon: Radio,
      color: "bg-red-500",
    },
    {
      title: "Gallery Images",
      titleTamil: "படத்தொகுப்பு படங்கள்",
      value: stats.galleryImages.toString(),
      icon: Images,
      color: "bg-purple-500",
    },
    {
      title: "Announcements",
      titleTamil: "அறிவிப்புகள்",
      value: stats.announcements.toString(),
      icon: Bell,
      color: "bg-orange-500",
    },
    {
      title: "Admin Users",
      titleTamil: "நிர்வாகிகள்",
      value: stats.users.toString(),
      icon: Users,
      color: "bg-indigo-500",
    },
  ];

  return (
    <div className="p-6">
      {/* Welcome Section */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-[#8B0000] to-[#660000] p-6 rounded-lg shadow-lg mb-6 text-white"
      >
        <h2 className="text-2xl text-[#FFD700] mb-2">
          வணக்கம் (Welcome)
        </h2>
        <p>Temple Management Dashboard - Manage all temple content from here</p>
      </motion.div>

      {/* Stats Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
        {statsConfig.map((stat, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.1 }}
            className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-[#FFD700] hover:shadow-xl transition-shadow"
          >
            <div className="flex items-center justify-between mb-4">
              <div className={`w-12 h-12 ${stat.color} rounded-lg flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <div className="text-3xl text-[#8B0000]">{loading ? "..." : stat.value}</div>
            </div>
            <h3 className="text-lg text-gray-700">{stat.title}</h3>
            <p className="text-sm text-gray-600">{stat.titleTamil}</p>
          </motion.div>
        ))}
      </div>

      {/* Sync All Data & Images to Firebase */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-white p-6 rounded-lg shadow-lg border-t-4 border-[#FFD700] mb-6"
      >
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h3 className="text-xl text-[#8B0000] font-bold flex items-center gap-2">
              <Database className="w-5 h-5" />
              <span>Firebase தரவுத்தள ஒத்திசைவு (Sync All Data & Images)</span>
            </h3>
            <p className="text-sm text-gray-600 mt-1">
              Save all temple festivals, announcements, pooja timings, live links, gallery photos, and posters into Firestore & Firebase Storage.
            </p>
            {syncProgress && (
              <p className="text-xs font-medium text-[#8B0000] mt-2">
                {syncProgress}
              </p>
            )}
            {lastSync && !syncing && (
              <p className="text-xs text-green-700 mt-2 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  Added: {lastSync.eventsAdded} events, {lastSync.announcementsAdded} announcements,{" "}
                  {lastSync.poojaTimingsAdded} pooja timings, {lastSync.livestreamsAdded} streams,{" "}
                  {lastSync.galleryAdded} gallery images, {lastSync.postersAdded} posters (skipped{" "}
                  {lastSync.skippedExisting} existing).
                </span>
              </p>
            )}
          </div>
          <button
            onClick={handleSyncAll}
            disabled={syncing}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 bg-[#8B0000] text-[#FFD700] font-bold rounded-lg hover:bg-[#660000] transition-colors disabled:opacity-60 shrink-0 cursor-pointer"
          >
            {syncing ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>Syncing to Firebase...</span>
              </>
            ) : (
              <>
                <Database className="w-5 h-5" />
                <span>Save All Data & Images to DB</span>
              </>
            )}
          </button>
        </div>
      </motion.div>

      {/* Firebase Permission Setup Alert */}
      {permissionError && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-red-50 border-2 border-red-400 rounded-lg p-6 mb-6 shadow-md"
        >
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-red-600 shrink-0 mt-0.5" />
            <div className="flex-1">
              <h3 className="text-lg font-bold text-red-900">
                Firebase Console Permissions Required (Missing or insufficient permissions)
              </h3>
              <p className="text-sm text-red-800 mt-1">
                Complete these 3 quick steps in{" "}
                <a
                  href="https://console.firebase.google.com/project/srimeenatchiamman"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-bold"
                >
                  Firebase Console (srimeenatchiamman)
                </a>
                , then Logout &amp; Login again:
              </p>
              <ol className="list-decimal list-inside text-sm text-red-900 mt-2 space-y-1">
                <li>
                  <strong>Authentication → Sign-in method → Email/Password</strong> → Enable &amp; Save.
                </li>
                <li>
                  <strong>Firestore Database → Rules</strong> → Paste &amp; Publish Firestore Rules.
                </li>
                <li>
                  <strong>Storage → Rules</strong> → Paste &amp; Publish Storage Rules.
                </li>
              </ol>
              <div className="flex flex-wrap gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => copyText(firestoreRulesSnippet, "Firestore Rules")}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-red-700 text-white text-xs font-bold rounded hover:bg-red-800 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Copy Firestore Rules
                </button>
                <button
                  type="button"
                  onClick={() => copyText(storageRulesSnippet, "Storage Rules")}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-700 text-white text-xs font-bold rounded hover:bg-amber-800 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  Copy Storage Rules
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* CRUD Management Hub */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.55 }}
        className="bg-white p-6 rounded-lg shadow-lg border-t-4 border-[#8B0000] mb-6"
      >
        <h3 className="text-xl text-[#8B0000] font-bold mb-1">
          CRUD நிர்வாகப் பிரிவுகள் (All Database CRUD Modules)
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          Create, Read, Update, and Delete temple content directly in Firebase Firestore &amp; Storage.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              icon: Calendar,
              title: "Events & Festivals",
              titleTamil: "திருவிழா & நிகழ்வுகள்",
              actions: "Create • Read • Edit • Delete",
              count: `${stats.events} saved`,
              color: "bg-green-600",
              link: "/admin/dashboard/events",
            },
            {
              icon: Bell,
              title: "Announcements",
              titleTamil: "அறிவிப்புகள்",
              actions: "Create • Read • Edit • Delete",
              count: `${stats.announcements} saved`,
              color: "bg-orange-600",
              link: "/admin/dashboard/announcements",
            },
            {
              icon: Clock,
              title: "Pooja Timings",
              titleTamil: "பூசை நேரங்கள்",
              actions: "Create • Read • Edit • Delete",
              count: "Daily & Special",
              color: "bg-amber-600",
              link: "/admin/dashboard/pooja-timings",
            },
            {
              icon: Radio,
              title: "Live Streaming",
              titleTamil: "நேரடி ஒளிபரப்பு",
              actions: "Create • Read • Edit • Delete",
              count: `${stats.liveStreams} saved`,
              color: "bg-red-600",
              link: "/admin/dashboard/livestreams",
            },
            {
              icon: Images,
              title: "Gallery Photos",
              titleTamil: "படத்தொகுப்பு",
              actions: "Upload • View • Delete",
              count: `${stats.galleryImages} images`,
              color: "bg-purple-600",
              link: "/admin/dashboard/gallery",
            },
            {
              icon: ImageIcon,
              title: "Posters & Banners",
              titleTamil: "சுவரொட்டிகள்",
              actions: "Upload • View • Delete",
              count: `${stats.posters} posters`,
              color: "bg-blue-600",
              link: "/admin/dashboard/posters",
            },
          ].map((item, idx) => (
            <a
              key={idx}
              href={item.link}
              className="group p-4 bg-[#FFF8DC]/60 hover:bg-[#FFD700]/30 rounded-xl border-2 border-[#FFD700] transition-all flex items-start justify-between gap-3"
            >
              <div className="flex items-start gap-3">
                <div className={`w-11 h-11 ${item.color} rounded-lg flex items-center justify-center shrink-0`}>
                  <item.icon className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-[#8B0000] text-base">{item.title}</h4>
                  <p className="text-xs text-gray-700">{item.titleTamil}</p>
                  <p className="text-[11px] font-semibold text-green-700 mt-1">{item.actions}</p>
                  <p className="text-[11px] text-gray-500">{loading ? "..." : item.count}</p>
                </div>
              </div>
              <ArrowRight className="w-4 h-4 text-[#8B0000] mt-1 group-hover:translate-x-1 transition-transform" />
            </a>
          ))}
        </div>
      </motion.div>

      {/* Quick Actions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-white p-6 rounded-lg shadow-lg border-t-4 border-[#8B0000] mb-6"
      >
        <h3 className="text-xl text-[#8B0000] mb-4">
          விரைவு செயல்கள் (Quick Actions)
        </h3>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: ImageIcon, label: "Upload Poster", color: "bg-blue-500", link: "/admin/dashboard/posters" },
            { icon: Calendar, label: "Add Event", color: "bg-green-500", link: "/admin/dashboard/events" },
            { icon: Radio, label: "Start Live", color: "bg-red-500", link: "/admin/dashboard/livestreams" },
            { icon: Bell, label: "New Announcement", color: "bg-orange-500", link: "/admin/dashboard/announcements" },
          ].map((action, index) => (
            <a
              key={index}
              href={action.link}
              className="flex items-center gap-3 p-4 bg-[#FFF8DC] rounded-lg hover:bg-[#FFD700] transition-colors border-2 border-[#FFD700]"
            >
              <div className={`w-10 h-10 ${action.color} rounded-lg flex items-center justify-center`}>
                <action.icon className="w-5 h-5 text-white" />
              </div>
              <span className="text-[#8B0000]">{action.label}</span>
            </a>
          ))}
        </div>
      </motion.div>

      {/* Recent Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-white p-6 rounded-lg shadow-lg border-t-4 border-[#FFD700]"
      >
        <h3 className="text-xl text-[#8B0000] mb-4">
          சமீபத்திய செயல்பாடுகள் (Recent Activity)
        </h3>
        <div className="space-y-3">
          {[
            { action: "System initialized - Ready to manage content", time: "Just now", icon: Users },
            { action: "Dashboard loaded successfully", time: "Just now", icon: Bell },
          ].map((activity, index) => (
            <div
              key={index}
              className="flex items-center gap-3 p-3 bg-[#FFF8DC] rounded-lg"
            >
              <div className="w-10 h-10 bg-[#FFD700] rounded-full flex items-center justify-center">
                <activity.icon className="w-5 h-5 text-[#8B0000]" />
              </div>
              <div className="flex-1">
                <p className="text-gray-700">{activity.action}</p>
                <p className="text-xs text-gray-500">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Getting Started Guide */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="mt-6 p-6 bg-blue-50 border-2 border-blue-200 rounded-lg"
      >
        <h3 className="text-lg text-[#8B0000] mb-3">🚀 Getting Started</h3>
        <ol className="space-y-2 text-sm text-gray-700 list-decimal list-inside">
          <li>Upload festival posters and event images</li>
          <li>Create and manage temple events and festivals</li>
          <li>Configure live streaming (YouTube or Facebook)</li>
          <li>Add gallery photos of temple and ceremonies</li>
          <li>Post announcements for devotees</li>
          <li>All content will automatically appear on the public website</li>
        </ol>
      </motion.div>
    </div>
  );
}
