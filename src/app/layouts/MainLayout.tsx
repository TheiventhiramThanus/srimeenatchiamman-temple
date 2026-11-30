import { Outlet, Link, useLocation } from "react-router";
import { Menu, X, Phone, Mail } from "lucide-react";
import { useState, useEffect } from "react";
import { settingsAPI, onTempleDataChange } from "../utils/api";
import { DEFAULT_SITE_SETTINGS, SiteSettings } from "../data/siteSettingsData";
import { motion, AnimatePresence } from "motion/react";

export function MainLayout() {
  const [settings, setSettings] = useState<SiteSettings>(() => {
    if (typeof window !== "undefined") {
      try {
        const stored = localStorage.getItem("temple_site_settings");
        if (stored) return { ...DEFAULT_SITE_SETTINGS, ...JSON.parse(stored) };
      } catch {}
    }
    return DEFAULT_SITE_SETTINGS;
  });

  const loadSettings = () => {
    settingsAPI.get().then((res) => {
      if (res.settings) {
        setSettings({ ...DEFAULT_SITE_SETTINGS, ...(res.settings as Partial<SiteSettings>) });
      }
    }).catch(() => {});
  };

  useEffect(() => {
    loadSettings();

    const unsubscribe = onTempleDataChange((col) => {
      if (!col || col === "settings") {
        loadSettings();
      }
    });

    return unsubscribe;
  }, []);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/festivals", label: "Festivals" },
    { path: "/pooja-timings", label: "Pooja Timings" },
    { path: "/ubayam", label: "உபயகாரர்கள்" },
    { path: "/souvenir-2016", label: "சிறப்பு மலர்" },
    { path: "/live-streaming", label: "Live" },
    { path: "/contact", label: "Contact" },
  ];

  const isActive = (path: string) => {
    return location.pathname === path;
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8DC] overflow-x-hidden w-full">
      {/* Scrolling Announcement Bar */}
      <div className="bg-[#8B0000] text-[#FFD700] py-2 overflow-hidden select-none">
        <div className="whitespace-nowrap animate-smooth-marquee">
          {settings.marqueeText}
        </div>
      </div>

      {/* Header */}
      <header className="bg-[#8B0000] text-white shadow-lg sticky top-0 z-50">
        <div className="container mx-auto px-4">
          {/* Top Bar */}
          <div className="border-b border-[#FFD700]/25 py-1.5 hidden md:flex justify-between items-center text-xs">
            <div className="flex items-center gap-5">
              <div className="flex items-center gap-2">
                <Phone className="w-3.5 h-3.5 text-[#FFD700]" />
                <a href="tel:0773288229" className="text-[#FFD700] hover:underline font-medium">{settings.phone1}</a>
                <span className="text-[#FFD700]/60">|</span>
                <a href="tel:0772200646" className="text-[#FFD700] hover:underline font-medium">{settings.phone2}</a>
                <span className="text-[#FFD700]/60">|</span>
                <a href="tel:0766423456" className="text-[#FFD700] hover:underline font-medium">{settings.phone3}</a>
              </div>
              <div className="flex items-center gap-1.5">
                <Mail className="w-3.5 h-3.5 text-[#FFD700]" />
                <a href="mailto:srimeenadchiamman1970@gmail.com" className="text-[#FFD700] hover:underline">
                  {settings.email}
                </a>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <span className="text-[#FFD700]/80">பதிவு இல: {settings.regNumber}</span>
              <Link to="/admin" className="text-[#FFD700] hover:text-white transition-colors bg-[#660000] px-2.5 py-0.5 rounded text-xs">
                Admin Login
              </Link>
            </div>
          </div>

          {/* Main Navigation */}
          <div className="py-2.5 flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-full overflow-hidden border-2 border-[#FFD700] shadow-md bg-white shrink-0 group-hover:scale-105 transition-transform">
                <img
                  src="/temple-images/temple-logo.jpg"
                  alt="ஸ்ரீ மீனாட்சி அம்பாள் தேவஸ்தானம்"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div>
                <h1 className="text-lg md:text-xl font-bold text-[#FFD700] leading-tight">
                  ஸ்ரீ மீனாட்சி அம்பாள் தேவஸ்தானம்
                </h1>
                <p className="text-xs text-gray-200">Sri Meenatchi Amman Devasthanam • Sangatthanai</p>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-1 xl:gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-2.5 py-1.5 xl:px-3.5 xl:py-2 rounded-lg text-xs xl:text-sm font-semibold transition-all whitespace-nowrap ${
                    isActive(link.path)
                      ? "bg-[#FFD700] text-[#8B0000] shadow-md"
                      : "text-white hover:bg-[#660000] hover:text-[#FFD700]"
                  }`}
                >
                  {link.label}
                </Link>
              ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden text-[#FFD700] p-2"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.nav
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="lg:hidden bg-[#660000] overflow-hidden"
            >
              <div className="container mx-auto px-4 py-4 space-y-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`block px-4 py-3 rounded transition-all ${
                      isActive(link.path)
                        ? "bg-[#FFD700] text-[#8B0000]"
                        : "text-white hover:bg-[#8B0000]"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-[#8B0000] text-white">
        <div className="container mx-auto px-4 py-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-[#FFD700] text-xl mb-4">Temple Information</h3>
              <p className="text-sm leading-relaxed mb-2">
                ஈழவாரியம்பதியுறை அருள்மிகு ஸ்ரீ மீனாட்சி அம்பாள் தேவஸ்தானம்<br />
                சங்கத்தானை, சாவகச்சேரி, இலங்கை<br />
                <span className="text-[#FFD700] font-semibold">பதிவு இல: HA/05/JA/648</span>
              </p>
            </div>
            <div>
              <h3 className="text-[#FFD700] text-xl mb-4">Quick Links</h3>
              <div className="space-y-2">
                <Link to="/about" className="block text-sm hover:text-[#FFD700] transition-colors">
                  About Temple
                </Link>
                <Link to="/festivals" className="block text-sm hover:text-[#FFD700] transition-colors">
                  Festival Calendar
                </Link>
                <Link to="/pooja-timings" className="block text-sm hover:text-[#FFD700] transition-colors">
                  Pooja Timings & Offerings
                </Link>
                <Link to="/ubayam" className="block text-sm text-[#FFD700] font-semibold hover:underline transition-colors">
                  உபயகாரர்கள் விபரம் (Ubayam)
                </Link>
                <Link to="/contact" className="block text-sm hover:text-[#FFD700] transition-colors">
                  Contact Us
                </Link>
              </div>
            </div>
            <div>
              <h3 className="text-[#FFD700] text-xl mb-4">Contact</h3>
              <p className="text-sm space-y-1">
                <span className="block">தலைவர்: <a href="tel:0773288229" className="hover:underline text-[#FFD700]">077 328 8229</a></span>
                <span className="block">செயலாளர்: <a href="tel:0772200646" className="hover:underline text-[#FFD700]">077 220 0646</a></span>
                <span className="block">பொருளாளர்: <a href="tel:0766423456" className="hover:underline text-[#FFD700]">076 642 3456</a></span>
                <span className="block pt-1">Email: <a href="mailto:srimeenadchiamman1970@gmail.com" className="hover:underline text-[#FFD700]">srimeenadchiamman1970@gmail.com</a></span>
              </p>
            </div>
          </div>
          <div className="border-t border-[#FFD700]/30 mt-8 pt-6 text-center">
            <p className="text-sm text-[#FFD700]">
              © 2026 Arulmigu Sri Meenatchi Amman Devasthanam. All rights reserved.
            </p>
            <p className="text-xs mt-2">
              மேன்மை கொள் சைவ நீதி விளங்குக உலகமெல்லாம்
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
