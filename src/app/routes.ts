import { createBrowserRouter } from "react-router";
import { HomePage } from "./pages/HomePage";
import { AboutPage } from "./pages/AboutPage";
import { FestivalsPage } from "./pages/FestivalsPage";
import { PoojaTimingsPage } from "./pages/PoojaTimingsPage";
import { LiveStreamingPage } from "./pages/LiveStreamingPage";
import { GalleryPage } from "./pages/GalleryPage";
import { AnnouncementsPage } from "./pages/AnnouncementsPage";
import { ContactPage } from "./pages/ContactPage";
import { UbayamPage } from "./pages/UbayamPage";
import { BookReaderPage } from "./pages/BookReaderPage";
import { AdminLoginPage } from "./pages/admin/AdminLoginPage";
import { AdminDashboardPage } from "./pages/admin/AdminDashboardPage";
import { EventManagementPage } from "./pages/admin/EventManagementPage";
import { PosterManagementPage } from "./pages/admin/PosterManagementPage";
import { AnnouncementManagementPage } from "./pages/admin/AnnouncementManagementPage";
import { GalleryManagementPage } from "./pages/admin/GalleryManagementPage";
import { LiveStreamManagementPage } from "./pages/admin/LiveStreamManagementPage";
import { PoojaTimingsManagementPage } from "./pages/admin/PoojaTimingsManagementPage";
import { SiteSettingsManagementPage } from "./pages/admin/SiteSettingsManagementPage";
import { MainLayout } from "./layouts/MainLayout";
import { ProtectedAdminLayout } from "./layouts/ProtectedAdminLayout";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: MainLayout,
    children: [
      { index: true, Component: HomePage },
      { path: "about", Component: AboutPage },
      { path: "festivals", Component: FestivalsPage },
      { path: "pooja-timings", Component: PoojaTimingsPage },
      { path: "ubayam", Component: UbayamPage },
      { path: "live-streaming", Component: LiveStreamingPage },
      { path: "announcements", Component: AnnouncementsPage },
      { path: "souvenir-2016", Component: BookReaderPage },
      { path: "book", Component: BookReaderPage },
      { path: "malar", Component: BookReaderPage },
      { path: "contact", Component: ContactPage },
    ],
  },
  {
    path: "/admin",
    children: [
      { index: true, Component: AdminLoginPage },
      {
        path: "dashboard",
        Component: ProtectedAdminLayout,
        children: [
          { index: true, Component: AdminDashboardPage },
          { path: "events", Component: EventManagementPage },
          { path: "posters", Component: PosterManagementPage },
          { path: "announcements", Component: AnnouncementManagementPage },
          { path: "gallery", Component: GalleryManagementPage },
          { path: "livestreams", Component: LiveStreamManagementPage },
          { path: "pooja-timings", Component: PoojaTimingsManagementPage },
          { path: "settings", Component: SiteSettingsManagementPage },
        ],
      },
    ],
  },
]);