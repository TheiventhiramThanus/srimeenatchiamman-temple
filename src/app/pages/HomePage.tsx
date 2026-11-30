import { Link } from "react-router";
import { 
  Calendar, 
  Clock, 
  ArrowRight, 
  Flame, 
  Sparkles, 
  Users, 
  Award, 
  Phone, 
  ChevronRight,
  Sun,
  Sunrise,
  Sunset
} from "lucide-react";
import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { settingsAPI, onTempleDataChange } from "../utils/api";
import { DEFAULT_SITE_SETTINGS, SiteSettings } from "../data/siteSettingsData";

export function HomePage() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);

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
  const calculateTimeLeft = () => {
    const targetDate = new Date(settings?.countdownTargetDate || "2027-02-12T00:00:00").getTime();
    const distance = targetDate - new Date().getTime();

    if (distance > 0) {
      return {
        days: Math.floor(distance / (1000 * 60 * 60 * 24)),
        hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
        minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
        seconds: Math.floor((distance % (1000 * 60)) / 1000),
      };
    }
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft);

  // Countdown to next festival (Masi Maga Mahotsavam 12.02.2027)
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const quickFeatures = [
    {
      titleTamil: "நித்திய & மாத பூஜைகள்",
      titleEnglish: "Daily & Monthly Poojas",
      desc: "காலை (7.30), மதியம் (11.00), மாலை (5.00) நித்திய பூஜைகள் மற்றும் 12 மாத பூஜை விபரம்.",
      icon: <Sunrise className="w-7 h-7 text-[#8B0000]" />,
      link: "/pooja-timings",
      linkText: "பூஜை நேரங்கள்",
      accent: "from-[#FFD700] to-[#FFA500]",
    },
    {
      titleTamil: "வருடாந்த மகோற்சவம்",
      titleEnglish: "Annual Mahotsavam",
      desc: "12 திருவிழாக்கள் – கொடியேற்றம், வேட்டை, சப்பரம், தேர்த்திருவிழா முதல் தீர்த்தம் வரை.",
      icon: <Sparkles className="w-7 h-7 text-[#FFD700]" />,
      link: "/festivals",
      linkText: "திருவிழா அட்டவணை",
      accent: "from-[#8B0000] to-[#660000]",
      dark: true,
    },
    {
      titleTamil: "பூஜை உபயகாரர்கள் விபரம்",
      titleEnglish: "Ubayam & Sponsors List",
      desc: "12 மாத பூஜைகள், மகோற்சவம், நவராத்திரி, கௌரி காப்பு மற்றும் 52 கூட்டுப் பிரார்த்தனை உபயகாரர்கள்.",
      icon: <Users className="w-7 h-7 text-[#8B0000]" />,
      link: "/ubayam",
      linkText: "உபயகாரர் பட்டியல்",
      accent: "from-[#FFD700] to-[#FFA500]",
    },
    {
      titleTamil: "விசேட நேர்த்திக்கடன்கள்",
      titleEnglish: "Special Offerings & Fees",
      desc: "பூசை கட்டுதல், முடி எடுத்தல், குழந்தை எடுத்தல், காது குத்துதல், பால் செம்பு கட்டண விபரங்கள்.",
      icon: <Award className="w-7 h-7 text-[#FFD700]" />,
      link: "/pooja-timings",
      linkText: "கட்டண விபரங்கள்",
      accent: "from-[#660000] to-[#8B0000]",
      dark: true,
    },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8DC]">
      {/* HERO SECTION - Full Desktop Viewport Height, Temple Fully Visible Down to Ground */}
      <section className="relative min-h-[580px] md:min-h-[calc(100vh-80px)] py-8 sm:py-12 md:py-16 lg:py-20 flex items-center overflow-hidden">
        {/* Background Image with optimized gradient overlay */}
        <div
          className="absolute inset-0 bg-cover bg-[center_bottom] md:bg-[right_bottom]"
          style={{
            backgroundImage: `url('/temple-images/temple-hero-banner.jpg')`,
          }}
        >
          {/* Desktop Overlay: Natural maroon gradient on left text area, keeping the temple vibrant on the right */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#4A0000]/95 via-[#700000]/80 via-35% via-transparent to-transparent hidden md:block"></div>
          {/* Mobile Overlay: Deep spiritual maroon/dark vignette for 100% crystal-clear readability */}
          <div className="absolute inset-0 bg-black/40 md:hidden"></div>
          <div className="absolute inset-0 bg-gradient-to-b from-[#500000]/90 via-black/75 to-black/92 md:hidden"></div>
        </div>

        <div className="relative container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Heading, Intro, CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="lg:col-span-7 text-left"
            >
              {/* Spiritual Top Pill */}
              <div className="inline-flex items-center gap-1.5 sm:gap-2 bg-[#FFD700] text-[#8B0000] px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full text-xs sm:text-sm font-bold mb-2.5 sm:mb-3 shadow-lg border border-[#FFA500]/60">
                <span>🕉️</span>
                <span>{settings.topPillTamil}</span>
                <span className="hidden sm:inline">•</span>
                <span className="hidden sm:inline text-xs">{settings.topPillReg}</span>
              </div>

              {/* Subtitle */}
              <p className="text-amber-200 text-xs sm:text-sm font-bold tracking-wide mb-1 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                {settings.subLocationTamil}
              </p>

              {/* Main Heading */}
              <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-4xl xl:text-5xl font-black text-[#FFD700] leading-tight mb-2 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                அருள்மிகு ஸ்ரீ மீனாட்சி அம்பாள் தேவஸ்தானம்
              </h1>

              {/* English Name */}
              <p className="text-gray-100 text-xs sm:text-sm md:text-base font-semibold mb-2.5 drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                {settings.englishTitle}
              </p>

              {/* Short Description */}
              <p className="text-gray-200 text-xs sm:text-sm leading-relaxed mb-4 sm:mb-5 max-w-2xl drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">
                {settings.descriptionTamil}
              </p>

              {/* Action Buttons - Fully responsive & touch-friendly */}
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2.5 sm:gap-3.5 pt-1">
                <Link
                  to="/festivals"
                  className="bg-[#FFD700] text-[#8B0000] px-2.5 sm:px-5 py-2.5 rounded-xl font-bold hover:bg-[#FFC700] transition-all shadow-lg border border-[#FFA500] flex items-center justify-center gap-1 text-xs sm:text-sm min-h-[44px] active:scale-95 text-center"
                >
                  <span>🚩</span>
                  <span>திருவிழாக்கள்</span>
                  <ArrowRight className="w-3.5 h-3.5 hidden sm:inline" />
                </Link>

                <Link
                  to="/ubayam"
                  className="bg-[#8B0000] border-2 border-[#FFD700] text-[#FFD700] px-2.5 sm:px-5 py-2.5 rounded-xl font-bold hover:bg-[#660000] transition-all shadow-lg text-xs sm:text-sm flex items-center justify-center gap-1 min-h-[44px] active:scale-95 text-center"
                >
                  <span>📜</span>
                  <span>உபயகாரர்கள்</span>
                </Link>

                <Link
                  to="/pooja-timings"
                  className="bg-black/60 border border-[#FFD700]/70 text-white px-2.5 sm:px-5 py-2.5 rounded-xl font-semibold hover:bg-black/80 transition-all text-xs sm:text-sm flex items-center justify-center gap-1 shadow-md min-h-[44px] active:scale-95 text-center"
                >
                  <span>🪔</span>
                  <span>பூஜை நேரங்கள்</span>
                </Link>

                <Link
                  to="/live-streaming"
                  className="bg-red-700/90 border border-red-500/50 hover:bg-red-600 text-white px-2.5 sm:px-5 py-2.5 rounded-xl font-semibold transition-all text-xs sm:text-sm flex items-center justify-center gap-1 shadow-md min-h-[44px] active:scale-95 text-center"
                >
                  <Flame className="w-3.5 h-3.5 text-[#FFD700]" />
                  <span>நேரடி ஒளிபரப்பு</span>
                </Link>
              </div>
            </motion.div>

            {/* Right Column: Floating Glassmorphism Countdown & Schedule Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }}
              className="lg:col-span-5"
            >
              <div className="bg-black/60 backdrop-blur-xl border-2 border-[#FFD700]/70 rounded-3xl p-5 sm:p-6 text-white shadow-2xl">
                {/* Festival Header */}
                <div className="text-center pb-4 border-b border-white/15">
                  <span className="inline-block bg-[#8B0000] text-[#FFD700] text-[11px] font-bold px-3 py-0.5 rounded-full uppercase tracking-wider mb-1.5 border border-[#FFD700]/50">
                    {settings.nextFestivalTag}
                  </span>
                  <h3 className="text-lg sm:text-xl font-bold text-[#FFD700]">
                    {settings.nextFestivalTitle}
                  </h3>
                  <p className="text-xs text-gray-300">
                    {settings.nextFestivalSubtitle}
                  </p>
                </div>

                {/* Countdown Timer Grid */}
                <div className="grid grid-cols-4 gap-2 my-4">
                  {[
                    { val: timeLeft.days, label: "நாட்கள்", sub: "Days" },
                    { val: timeLeft.hours, label: "மணி", sub: "Hours" },
                    { val: timeLeft.minutes, label: "நிமிடம்", sub: "Mins" },
                    { val: timeLeft.seconds, label: "விநாடி", sub: "Secs" },
                  ].map((unit, i) => (
                    <div
                      key={i}
                      className="bg-gradient-to-b from-[#8B0000]/80 to-[#660000]/90 border border-[#FFD700]/50 rounded-xl p-2.5 text-center shadow-inner"
                    >
                      <div className="text-2xl sm:text-3xl font-black text-[#FFD700]">
                        {unit.val.toString().padStart(2, "0")}
                      </div>
                      <div className="text-[10px] text-gray-200 font-semibold">{unit.label}</div>
                      <div className="text-[9px] text-[#FFD700]/80">{unit.sub}</div>
                    </div>
                  ))}
                </div>

                {/* Today's Daily Timings Preview */}
                <div className="bg-white/10 rounded-2xl p-3.5 border border-white/10 space-y-2 text-xs">
                  <div className="flex justify-between items-center text-gray-200">
                    <span className="flex items-center gap-1.5 font-semibold text-[#FFD700]">
                      <Sunrise className="w-4 h-4" /> காலை பூஜை:
                    </span>
                    <span className="font-bold">{settings.cardMorningPooja}</span>
                  </div>
                  <div className="flex justify-between items-center text-gray-200">
                    <span className="flex items-center gap-1.5 font-semibold text-[#FFD700]">
                      <Sun className="w-4 h-4" /> மதிய பூஜை:
                    </span>
                    <span className="font-bold">{settings.cardNoonPooja}</span>
                  </div>
                  <div className="flex justify-between items-center text-gray-200">
                    <span className="flex items-center gap-1.5 font-semibold text-[#FFD700]">
                      <Sunset className="w-4 h-4" /> மாலை பூஜை:
                    </span>
                    <span className="font-bold">{settings.cardEveningPooja}</span>
                  </div>
                </div>

                {/* Quick Committee Call */}
                <div className="mt-4 pt-3 border-t border-white/15 flex items-center justify-between text-xs">
                  <span className="text-gray-300">பரிபாலன சபை உதவிக்கு:</span>
                  <a
                    href="tel:0773288229"
                    className="flex items-center gap-1.5 text-[#FFD700] font-bold hover:underline"
                  >
                    <Phone className="w-3.5 h-3.5" /> 077 328 8229
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* QUICK SERVICES & FEATURES - 4 Responsive Interactive Cards */}
      <section className="py-12 md:py-16 bg-[#FFF8DC]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl md:text-4xl text-[#8B0000] font-bold mb-2">
              ஆலய முக்கிய சேவைகள் & விபரங்கள்
            </h2>
            <div className="w-20 h-1 bg-[#8B0000] mx-auto mb-3"></div>
            <p className="text-xs sm:text-sm text-gray-700 max-w-xl mx-auto">
              ஸ்ரீ மீனாட்சி அம்பாள் தேவஸ்தானத்தின் பூஜைகள், உபயங்கள் மற்றும் விசேட வழிபாடுகள்
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {quickFeatures.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className={`rounded-2xl p-6 shadow-lg border-2 transition-all hover:scale-[1.02] flex flex-col justify-between ${
                  item.dark
                    ? "bg-gradient-to-br from-[#8B0000] to-[#660000] text-white border-[#FFD700]"
                    : "bg-white text-gray-800 border-[#FFD700]"
                }`}
              >
                <div>
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-4 shadow ${
                    item.dark ? "bg-[#FFF8DC]" : "bg-[#FFF8DC] border border-[#FFD700]"
                  }`}>
                    {item.icon}
                  </div>
                  <h3 className={`text-lg font-bold mb-1 ${item.dark ? "text-[#FFD700]" : "text-[#8B0000]"}`}>
                    {item.titleTamil}
                  </h3>
                  <p className={`text-xs font-semibold mb-3 ${item.dark ? "text-gray-200" : "text-gray-500"}`}>
                    {item.titleEnglish}
                  </p>
                  <p className={`text-xs leading-relaxed mb-6 ${item.dark ? "text-gray-200" : "text-gray-600"}`}>
                    {item.desc}
                  </p>
                </div>

                <Link
                  to={item.link}
                  className={`inline-flex items-center justify-between w-full px-4 py-2.5 rounded-xl font-bold text-xs transition-all ${
                    item.dark
                      ? "bg-[#FFD700] text-[#8B0000] hover:bg-[#FFC700]"
                      : "bg-[#8B0000] text-[#FFD700] hover:bg-[#660000]"
                  }`}
                >
                  <span>{item.linkText}</span>
                  <ChevronRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FEATURED FESTIVAL SECTION - Responsive 2 Columns with Real Temple Photo */}
      <section className="py-12 md:py-16 bg-white border-y border-[#FFD700]/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center max-w-6xl mx-auto">
            {/* Left Image Card */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-5 relative"
            >
              <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-[#FFD700] relative aspect-[4/5] bg-gray-100">
                <ImageWithFallback
                  src="/temple-images/temple-2.jpeg"
                  alt="Sri Meenatchi Amman Alankaram"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-3 left-3 bg-[#8B0000] text-[#FFD700] px-3 py-1 rounded-full text-xs font-bold shadow">
                  அம்பாள் தரிசனம்
                </div>
              </div>
            </motion.div>

            {/* Right Details */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-7"
            >
              <div className="inline-block bg-[#FFF8DC] text-[#8B0000] border border-[#FFD700] px-3.5 py-1 rounded-full text-xs font-bold mb-3">
                விசேட அறிவிப்பு • Special Announcement
              </div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl text-[#8B0000] font-black mb-4">
                மாசி மக மகோற்சவ பெருவிழா – 2027
              </h2>
              <p className="text-gray-700 text-sm leading-relaxed mb-6">
                தெட்சிணாமூர்த்தி அருளால் மனம் போற்றப்படும் சாவகச்சேரி சங்கத்தானை 
                ஈழவாரியம்பதியுறை அருள்மிகு ஸ்ரீ மீனாட்சி அம்பாள் தேவஸ்தானத்தில் 
                வருடாந்த மாசி மக மகோற்சவ பெருவிழா 12.02.2027 அன்று கொடியேற்றத்துடன் ஆரம்பமாகவுள்ளது.
              </p>

              {/* Major Festival Dates Box */}
              <div className="bg-[#FFF8DC] p-5 rounded-2xl border-2 border-[#FFD700] mb-6">
                <h4 className="font-bold text-[#8B0000] text-sm mb-3">முக்கிய திருவிழா நாட்கள்:</h4>
                <div className="grid sm:grid-cols-2 gap-2.5 text-xs text-gray-800 font-medium">
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#8B0000]"></span>
                    <span>கொடியேற்றம்: 12.02.2027</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#8B0000]"></span>
                    <span>வேட்டைத்திருவிழா: 18.02.2027</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#8B0000]"></span>
                    <span>சப்பரத்திருவிழா: 19.02.2027</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#8B0000]"></span>
                    <span>தேர்த்திருவிழா: 20.02.2027</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#8B0000]"></span>
                    <span>தீர்த்தோற்சவம்: 21.02.2027</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#8B0000]"></span>
                    <span>வைரவர் சாந்தி: 23.02.2027</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link
                  to="/festivals"
                  className="bg-[#8B0000] text-[#FFD700] px-6 py-2.5 rounded-xl font-bold hover:bg-[#660000] transition-all text-xs sm:text-sm flex items-center gap-2"
                >
                  முழு திருவிழா விபரம் காண்க <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/ubayam"
                  className="bg-[#FFD700] text-[#8B0000] px-6 py-2.5 rounded-xl font-bold hover:bg-[#FFC700] transition-all text-xs sm:text-sm"
                >
                  உபயகாரர்கள் விபரம்
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* HISTORICAL SOUVENIR BOOK SECTION (சிறப்பு மலர் – 2016) */}
      <section className="py-12 md:py-16 bg-gradient-to-br from-[#8B0000] via-[#750000] to-[#500000] text-white relative overflow-hidden">
        {/* Subtle decorative circles */}
        <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#FFD700]/10 blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-black/40 blur-3xl pointer-events-none"></div>

        <div className="container mx-auto px-4 lg:px-8 relative max-w-6xl">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Book Cover Image with 3D shadow */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="lg:col-span-5 flex justify-center"
            >
              <Link 
                to="/souvenir-2016" 
                className="group relative block max-w-xs sm:max-w-sm rounded-2xl overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6)] border-4 border-[#FFD700] hover:scale-102 transition-transform duration-300"
                title="புத்தகத்தை வாசிக்க கிளிக் செய்யவும்"
              >
                <img
                  src="/temple-images/book-cover-2016.jpg"
                  alt="புதிய நவகலச சிற்பத்தேர் வெள்ளோட்ட விழா சிறப்பு மலர் (19.02.2016)"
                  className="w-full h-auto object-cover group-hover:brightness-105 transition-all"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-center p-4">
                  <span className="bg-[#FFD700] text-[#8B0000] font-black px-4 py-2 rounded-xl text-xs shadow-lg flex items-center gap-1.5">
                    <span>📖</span> வாசிக்க கிளிக் செய்க
                  </span>
                </div>
              </Link>
            </motion.div>

            {/* Book Info & Description */}
            <motion.div
              initial={{ opacity: 0, x: 25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="lg:col-span-7"
            >
              <div className="inline-flex items-center gap-2 bg-[#FFD700] text-[#8B0000] px-3.5 py-1 rounded-full text-xs font-bold mb-3 shadow">
                <span>📖</span>
                <span>ஆலய வரலாற்று சிறப்பு மலர் • 84 பக்கங்கள்</span>
              </div>

              <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-[#FFD700] leading-tight mb-3">
                புதிய நவகலச சிற்பத்தேர் வெள்ளோட்ட விழா சிறப்பு மலர்
              </h2>

              <p className="text-amber-200 text-sm font-semibold mb-3">
                சாவகச்சேரி சங்கத்தானை ஈழவாரியம்பதியுறை ஸ்ரீ மீனாட்சி அம்மன் தேவஸ்தானம் • 19.02.2016
              </p>

              <p className="text-gray-200 text-xs sm:text-sm leading-relaxed mb-6">
                ஈழவாரியம்பதியுறை அருள்மிகு ஸ்ரீ மீனாட்சி அம்பாள் தேவஸ்தானத்தின் புதிய நவகலச 
                சிற்பத்தேர் வெள்ளோட்ட விழாவை முன்னிட்டு வெளியிடப்பட்ட அரிய வரலாற்று சிறப்பு மலர். 
                இதில் ஆலயத் தோற்றம், சிற்பத்தேரின் கலை நுணுக்கங்கள், ஆன்மீக ஆக்கங்கள், 
                வரலாற்றுப் புகைப்படங்கள் மற்றும் உபயகாரர்களின் விபரங்கள் அடங்கிய 84 பக்கங்களையும் 
                பக்கவாரியாக வாசித்து மகிழலாம்.
              </p>

              {/* 4 Feature Badges */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 mb-6 text-center text-xs">
                <div className="bg-black/30 border border-[#FFD700]/40 rounded-xl p-2.5">
                  <div className="text-lg font-black text-[#FFD700]">84</div>
                  <div className="text-[11px] text-gray-300">முழுப் பக்கங்கள்</div>
                </div>
                <div className="bg-black/30 border border-[#FFD700]/40 rounded-xl p-2.5">
                  <div className="text-lg">🔍</div>
                  <div className="text-[11px] text-gray-300">பக்கவாரியாக வாசிப்பு</div>
                </div>
                <div className="bg-black/30 border border-[#FFD700]/40 rounded-xl p-2.5">
                  <div className="text-lg">📱</div>
                  <div className="text-[11px] text-gray-300">மொபைல் வசதி</div>
                </div>
                <div className="bg-black/30 border border-[#FFD700]/40 rounded-xl p-2.5">
                  <div className="text-lg font-black text-[#FFD700]">11 MB</div>
                  <div className="text-[11px] text-gray-300">முழு PDF தரவிறக்கம்</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/souvenir-2016"
                  className="bg-[#FFD700] text-[#8B0000] px-6 py-3 rounded-xl font-black hover:bg-[#FFC700] transition-all shadow-xl flex items-center gap-2 text-xs sm:text-sm active:scale-95"
                >
                  <span>📖</span>
                  <span>புத்தகத்தை வாசிக்க (Read Book)</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>

                <a
                  href="/books/temple-book-2016.pdf"
                  download="Sri_Meenatchi_Amman_Chariot_Festival_Souvenir_2016.pdf"
                  className="bg-black/40 border-2 border-[#FFD700] text-[#FFD700] hover:bg-[#660000] px-5 py-3 rounded-xl font-bold transition-all shadow-lg text-xs sm:text-sm flex items-center gap-2 active:scale-95"
                >
                  <span>📥</span>
                  <span>PDF தரவிறக்கம் (Download PDF)</span>
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* COMMITTEE & RECEIPT NOTICE BANNER */}
      <section className="py-12 bg-gradient-to-r from-[#8B0000] to-[#660000] text-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 items-center">
            {/* Column 1: Info */}
            <div>
              <div className="inline-block bg-[#FFD700] text-[#8B0000] text-xs font-bold px-3 py-1 rounded-full mb-3">
                பதிவு இல: HA/05/JA/648
              </div>
              <h3 className="text-xl font-bold text-[#FFD700] mb-2">
                ஸ்ரீ மீனாட்சி அம்பாள் தேவஸ்தானம்
              </h3>
              <p className="text-xs text-gray-200 leading-relaxed">
                சங்கத்தானை, சாவகச்சேரி, யாழ்ப்பாணம். அனைத்து பூஜைகள் மற்றும் விசேட நேர்த்திக்கடன்களுக்கு பரிபாலன சபையினரை தொடர்பு கொள்ளவும்.
              </p>
            </div>

            {/* Column 2: Receipt Notice */}
            <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-[#FFD700]/40">
              <h4 className="text-sm font-bold text-[#FFD700] mb-2">காணிக்கை & பற்றுச்சீட்டு:</h4>
              <p className="text-xs text-gray-100 leading-relaxed mb-3">
                பூஜைகள், அபிஷேகங்கள், உற்சவங்கள், நேர்த்திக்கடன்களுக்கு பரிபாலன சபையிடம் பணத்தினைச் செலுத்தி பற்றுச்சீட்டினைப் (Receipt) பெற்றுக் கொள்ளவும்.
              </p>
              <div className="text-[11px] font-bold text-[#FFD700]">
                * அர்ச்சனை சீட்டை பெற்று அர்ச்சனை செய்யவும்.
              </div>
            </div>

            {/* Column 3: Contact Numbers */}
            <div className="bg-white/10 backdrop-blur-md p-5 rounded-2xl border border-[#FFD700]/40 space-y-2.5 text-xs">
              <h4 className="font-bold text-[#FFD700] text-sm mb-1">பரிபாலன சபை தொடர்புகள்:</h4>
              <div className="flex justify-between items-center border-b border-white/10 pb-1.5">
                <span>தலைவர்:</span>
                <a href="tel:0773288229" className="text-[#FFD700] font-bold hover:underline">{settings.cardHelpline}</a>
              </div>
              <div className="flex justify-between items-center border-b border-white/10 pb-1.5">
                <span>செயலாளர்:</span>
                <a href="tel:0772200646" className="text-[#FFD700] font-bold hover:underline">077 220 0646</a>
              </div>
              <div className="flex justify-between items-center">
                <span>பொருளாளர்:</span>
                <a href="tel:0766423456" className="text-[#FFD700] font-bold hover:underline">076 642 3456</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
