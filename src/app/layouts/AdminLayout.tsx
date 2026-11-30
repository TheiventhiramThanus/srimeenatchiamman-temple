import { useState } from "react";
import { useNavigate, useLocation, Outlet } from "react-router";
import { motion } from "motion/react";
import {
  LayoutDashboard,
  Image as ImageIcon,
  Calendar,
  Radio,
  Images,
  Bell,
  Clock,
  Settings,
  Users,
  LogOut,
  Menu,
  X,
} from "lucide-react";
import { authAPI } from "../utils/api";
import { toast } from "sonner";

export function AdminLayout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = async () => {
    try {
      await authAPI.signout();
      toast.success("Logged out successfully");
      navigate("/admin");
    } catch (error: any) {
      console.error("Logout error:", error);
      toast.success("Logged out");
      navigate("/admin");
    }
  };

  const menuItems = [
    { 
      icon: LayoutDashboard, 
      label: "Dashboard", 
      labelTamil: "முகப்பு", 
      path: "/admin/dashboard"
    },
    { 
      icon: ImageIcon, 
      label: "Poster Management", 
      labelTamil: "சுவரொட்டி நிர்வாகம்",
      path: "/admin/dashboard/posters"
    },
    { 
      icon: Calendar, 
      label: "Event Management", 
      labelTamil: "நிகழ்வு நிர்வாகம்",
      path: "/admin/dashboard/events"
    },
    { 
      icon: Radio, 
      label: "Live Streaming", 
      labelTamil: "நேரடி ஒளிபரப்பு",
      path: "/admin/dashboard/livestreams"
    },
    { 
      icon: Images, 
      label: "Gallery", 
      labelTamil: "படத்தொகுப்பு",
      path: "/admin/dashboard/gallery"
    },
    { 
      icon: Bell, 
      label: "Announcements", 
      labelTamil: "அறிவிப்புகள்",
      path: "/admin/dashboard/announcements"
    },
    { 
      icon: Clock, 
      label: "Pooja Timings", 
      labelTamil: "பூசை நேரங்கள்",
      path: "/admin/dashboard/pooja-timings"
    },
    {
      icon: Settings,
      label: "Site Settings",
      labelTamil: "முகப்பு உரை நிர்வாகம்",
      path: "/admin/dashboard/settings"
    },
  ];

  const handleNavigate = (path: string) => {
    navigate(path);
    setSidebarOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#FFF8DC]">
      {/* Top Navigation Bar */}
      <nav className="bg-[#8B0000] text-white shadow-lg sticky top-0 z-20">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden text-[#FFD700] hover:bg-[#660000] p-2 rounded"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            <div className="w-10 h-10 bg-[#FFD700] rounded-full flex items-center justify-center">
              <span className="text-[#8B0000] text-xl">ஓம்</span>
            </div>
            <div>
              <h1 className="text-xl text-[#FFD700]">Admin Dashboard</h1>
              <p className="text-sm text-white">நிர்வாக மையம்</p>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 bg-white/10 px-4 py-2 rounded-lg">
              <Users className="w-5 h-5 text-[#FFD700]" />
              <span className="text-sm">Admin User</span>
            </div>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 bg-[#660000] hover:bg-[#440000] px-4 py-2 rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
              <span className="hidden md:inline">Logout</span>
            </button>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Sidebar - Desktop */}
          <aside className="hidden lg:block lg:col-span-1">
            <div className="bg-white rounded-lg shadow-lg overflow-hidden border-4 border-[#FFD700] sticky top-24">
              <div className="bg-gradient-to-r from-[#8B0000] to-[#660000] p-4">
                <h2 className="text-[#FFD700] flex items-center gap-2">
                  <LayoutDashboard className="w-5 h-5" />
                  Menu
                </h2>
              </div>
              <nav className="p-2">
                {menuItems.map((item, index) => (
                  <motion.button
                    key={index}
                    onClick={() => handleNavigate(item.path)}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all mb-1 ${
                      location.pathname === item.path
                        ? "bg-[#FFD700] text-[#8B0000]"
                        : "text-gray-700 hover:bg-[#FFF8DC]"
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <div className="text-left text-sm">
                      <div>{item.label}</div>
                      <div className="text-xs opacity-75">{item.labelTamil}</div>
                    </div>
                  </motion.button>
                ))}
              </nav>
            </div>
          </aside>

          {/* Sidebar - Mobile */}
          {sidebarOpen && (
            <div className="fixed inset-0 bg-black/50 z-30 lg:hidden" onClick={() => setSidebarOpen(false)}>
              <motion.aside
                initial={{ x: -300 }}
                animate={{ x: 0 }}
                className="bg-white h-full w-64 shadow-xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="bg-gradient-to-r from-[#8B0000] to-[#660000] p-4">
                  <h2 className="text-[#FFD700] flex items-center gap-2">
                    <LayoutDashboard className="w-5 h-5" />
                    Menu
                  </h2>
                </div>
                <nav className="p-2">
                  {menuItems.map((item, index) => (
                    <button
                      key={index}
                      onClick={() => handleNavigate(item.path)}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all mb-1 ${
                        location.pathname === item.path
                          ? "bg-[#FFD700] text-[#8B0000]"
                          : "text-gray-700 hover:bg-[#FFF8DC]"
                      }`}
                    >
                      <item.icon className="w-5 h-5" />
                      <div className="text-left text-sm">
                        <div>{item.label}</div>
                        <div className="text-xs opacity-75">{item.labelTamil}</div>
                      </div>
                    </button>
                  ))}
                </nav>
              </motion.aside>
            </div>
          )}

          {/* Main Content */}
          <main className="lg:col-span-3">
            <div className="bg-white rounded-lg shadow-lg border-2 border-[#FFD700] min-h-[600px]">
              <Outlet />
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
