import { motion } from "motion/react";
import { 
  Calendar, 
  Clock, 
  Search, 
  Sparkles, 
  MapPin, 
  Flame, 
  X,
  ArrowRight,
  Download,
  Image as ImageIcon
} from "lucide-react";
import { useState, useEffect, useMemo } from "react";
import { eventsAPI, postersAPI, onTempleDataChange } from "../utils/api";
import { DEFAULT_EVENTS } from "../data/defaultTempleData";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";

interface FestivalEvent {
  id: string;
  title: string;
  titleTamil: string;
  category: "mahotsavam" | "viratham" | "monthly" | "special";
  date: string;
  tamilMonth?: string;
  time: string;
  description: string;
  descriptionTamil: string;
  location: string;
  locationTamil: string;
  isMegaEvent?: boolean;
  createdAt?: string;
}

const defaultEvents: FestivalEvent[] = DEFAULT_EVENTS;

export function FestivalsPage() {
  const [festivalEvents, setFestivalEvents] = useState<FestivalEvent[]>(defaultEvents);
  const [posters, setPosters] = useState<any[]>([]);
  const [selectedPoster, setSelectedPoster] = useState<any | null>(null);
  const [loading, setLoading] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const loadEvents = async () => {
    try {
      setLoading(true);
      const result = await eventsAPI.getAll();
      if (result.events && result.events.length > 0) {
        const apiEvents = (result.events as any[]).map((e: any) => ({
          ...e,
          category: e.category || "special",
        }));
        setFestivalEvents(apiEvents);
      }
    } catch {
      setFestivalEvents(defaultEvents);
    } finally {
      setLoading(false);
    }
  };

  const loadPosters = async () => {
    try {
      const result = await postersAPI.getAll();
      if (result.posters && result.posters.length > 0) {
        setPosters(result.posters);
      }
    } catch {}
  };

  useEffect(() => {
    loadEvents();
    loadPosters();

    const unsubscribe = onTempleDataChange((col) => {
      if (!col || col === "events") loadEvents();
      if (!col || col === "posters") loadPosters();
    });

    return unsubscribe;
  }, []);

  const filteredEvents = useMemo(() => {
    return festivalEvents.filter(event => {
      const matchesCategory = 
        activeCategory === "all" ? true :
        activeCategory === "mahotsavam" ? event.category === "mahotsavam" :
        activeCategory === "viratham" ? event.category === "viratham" :
        activeCategory === "special" ? (event.category === "special" || event.category === "monthly") :
        true;

      const query = searchQuery.toLowerCase().trim();
      if (!query) return matchesCategory;

      return matchesCategory && (
        event.title.toLowerCase().includes(query) ||
        event.titleTamil.toLowerCase().includes(query) ||
        event.description.toLowerCase().includes(query) ||
        event.descriptionTamil.toLowerCase().includes(query) ||
        (event.date && event.date.toLowerCase().includes(query)) ||
        (event.tamilMonth && event.tamilMonth.toLowerCase().includes(query))
      );
    });
  }, [festivalEvents, activeCategory, searchQuery]);

  return (
    <div className="min-h-screen bg-[#FFFDF5] py-12 md:py-16 text-gray-800">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Page Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-[#8B0000]/10 text-[#8B0000] px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold mb-3 border border-[#8B0000]/20">
            <Sparkles className="w-4 h-4 text-[#FFD700]" />
            <span>பதிவு இலக்கம்: HA/05/JA/648 • சங்கத்தானை, சாவகச்சேரி</span>
          </div>

          <h1 className="text-3xl md:text-5xl lg:text-6xl text-[#8B0000] font-black tracking-tight mb-3">
            வரவிருக்கும் திருவிழாக்கள் & உற்சவங்கள்
          </h1>
          <h2 className="text-xl md:text-2xl text-amber-700 font-semibold mb-3">
            Upcoming Temple Festivals & Annual Mahotsavam Calendar
          </h2>
          <p className="text-gray-600 max-w-3xl mx-auto text-sm md:text-base leading-relaxed">
            ஈழவாரியம்பதியுறை அருள்மிகு ஸ்ரீ மீனாட்சி அம்பாள் தேவஸ்தானத்தில் ஆண்டுதோறும் பக்திபூர்வமாக நடைபெறும் 
            வருடாந்த மகோற்சவம், விசேட விரதங்கள் மற்றும் மாதாந்த புண்ணிய உற்சவங்களின் விபரங்கள்.
          </p>
          <div className="w-28 h-1 bg-gradient-to-r from-transparent via-[#8B0000] to-transparent mx-auto mt-4"></div>
        </motion.div>

        {/* Featured Mega Event Banner - Masi Magam Mahotsavam 2027 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="mb-12 rounded-2xl overflow-hidden shadow-2xl border-4 border-[#FFD700] bg-gradient-to-br from-[#4A0000] via-[#750000] to-[#990000] text-white relative"
        >
          <div className="p-6 md:p-8 space-y-4 relative z-10">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bg-[#FFD700] text-[#700000] text-xs font-black uppercase px-3 py-1 rounded-full shadow flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 fill-[#700000]" />
                அடுத்த பிரம்மாண்ட பெருவிழா (Next Major Festival)
              </span>
              <span className="bg-black/30 backdrop-blur-sm text-amber-200 text-xs px-3 py-1 rounded-full border border-amber-300/30">
                மாசி மாதம் • 12 நாட்கள் உற்சவம்
              </span>
            </div>

            <h3 className="text-2xl md:text-4xl font-extrabold text-[#FFE67C] leading-snug">
              மாசி மக மகோற்சவ பெருவிழா 2027
            </h3>
            <p className="text-gray-200 text-sm md:text-base leading-relaxed max-w-4xl">
              அருள்மிகு ஸ்ரீ மீனாட்சி அம்பாள் தேவஸ்தான வருடாந்த மாசி மக மகோற்சவ பெருவிழா 
              <strong className="text-white"> 12.02.2027</strong> அன்று கொடியேற்றத்துடன் ஆரம்பமாகி, 
              சப்பரம், நவகலச சிற்பத் தேர்த்திருவிழா, மற்றும் தீர்த்தோற்சவம் என 12 நாட்கள் கோலாகலமாக நடைபெறும்.
            </p>

            {/* Quick Key Dates Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-2 max-w-4xl">
              <div className="bg-black/25 p-3 rounded-xl border border-amber-200/20 text-center">
                <div className="text-[11px] text-amber-300 font-bold">1ஆம் திருவிழா</div>
                <div className="text-sm font-semibold text-white">கொடியேற்றம்</div>
                <div className="text-xs text-amber-200 font-bold">12.02.2027</div>
              </div>
              <div className="bg-black/25 p-3 rounded-xl border border-amber-200/20 text-center">
                <div className="text-[11px] text-amber-300 font-bold">8ஆம் திருவிழா</div>
                <div className="text-sm font-semibold text-white">சப்பரத் திருவிழா</div>
                <div className="text-xs text-amber-200 font-bold">19.02.2027</div>
              </div>
              <div className="bg-[#FFD700]/25 p-3 rounded-xl border border-[#FFD700] text-center shadow">
                <div className="text-[11px] text-[#FFD700] font-black">9ஆம் திருவிழா</div>
                <div className="text-sm font-bold text-white">தேர்த்திருவிழா</div>
                <div className="text-xs text-amber-200 font-bold">20.02.2027</div>
              </div>
              <div className="bg-black/25 p-3 rounded-xl border border-amber-200/20 text-center">
                <div className="text-[11px] text-amber-300 font-bold">10ஆம் திருவிழா</div>
                <div className="text-sm font-semibold text-white">தீர்த்தத் திருவிழா</div>
                <div className="text-xs text-amber-200 font-bold">21.02.2027</div>
              </div>
            </div>

            {/* Action Link */}
            <div className="pt-2">
              <a
                href="#mahotsavam-schedule"
                className="bg-[#FFD700] text-[#700000] hover:bg-[#FFE04D] px-5 py-2.5 rounded-xl font-bold text-sm transition-all shadow-lg hover:shadow-xl inline-flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                12 நாள் திருவிழா அட்டவணை காண்க
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Filter and Search Bar */}
        <div className="mb-8 space-y-4">
          <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
            
            {/* Category Filter Pills */}
            <div className="flex flex-wrap gap-2 w-full md:w-auto">
              {[
                { id: "all", label: "அனைத்து உற்சவங்கள் (All)", count: festivalEvents.length },
                { id: "mahotsavam", label: "மகோற்சவம் (Mahotsavam)", count: festivalEvents.filter(e => e.category === "mahotsavam").length },
                { id: "viratham", label: "விரதங்கள் (Virathams)", count: festivalEvents.filter(e => e.category === "viratham").length },
                { id: "special", label: "விசேட உற்சவங்கள் (Special Days)", count: festivalEvents.filter(e => e.category === "special" || e.category === "monthly").length },
              ].map(tab => (
                <button
                  key={tab.id}
                  onClick={() => setActiveCategory(tab.id)}
                  className={`px-4 py-2 rounded-xl text-xs md:text-sm font-bold transition-all flex items-center gap-1.5 ${
                    activeCategory === tab.id
                      ? "bg-[#8B0000] text-[#FFD700] shadow-md border-2 border-[#8B0000]"
                      : "bg-white text-gray-700 hover:bg-amber-50 border border-gray-200"
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.5 rounded-full ${
                    activeCategory === tab.id ? "bg-[#FFD700] text-[#8B0000]" : "bg-gray-100 text-gray-600"
                  }`}>
                    {tab.count}
                  </span>
                </button>
              ))}
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="திருவிழா பெயர் / மாதம் தேடுக..."
                className="w-full pl-9 pr-8 py-2 bg-white border border-gray-300 rounded-xl text-xs md:text-sm focus:outline-none focus:ring-2 focus:ring-[#8B0000] focus:border-transparent transition"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

          </div>

          {searchQuery && (
            <div className="text-xs text-gray-500 flex items-center justify-between">
              <span>"{searchQuery}" தேடலில் {filteredEvents.length} திருவிழாக்கள் கண்டறியப்பட்டன.</span>
              <button onClick={() => setSearchQuery("")} className="text-[#8B0000] hover:underline font-semibold">
                அனைத்தையும் காட்டு
              </button>
            </div>
          )}
        </div>

        {/* Festival Events Cards List (Clean - Without Sponsors and Images) */}
        {loading ? (
          <div className="text-center py-16">
            <div className="w-12 h-12 border-4 border-[#FFD700] border-t-[#8B0000] rounded-full animate-spin mx-auto"></div>
            <p className="text-[#8B0000] font-semibold mt-4 text-sm">திருவிழா விபரங்கள் பதிவேற்றப்படுகின்றன...</p>
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center border border-gray-200 max-w-lg mx-auto shadow-sm">
            <Calendar className="w-12 h-12 text-amber-500 mx-auto mb-3 opacity-60" />
            <h4 className="text-lg font-bold text-gray-800 mb-1">திருவிழாக்கள் எதுவும் காணப்படவில்லை</h4>
            <p className="text-xs text-gray-500 mb-4">உங்கள் தேடலுக்குரிய திருவிழாக்கள் பட்டியலில் இல்லை. வேறு பெயரைத் தட்டச்சு செய்து பார்க்கவும்.</p>
            <button
              onClick={() => { setActiveCategory("all"); setSearchQuery(""); }}
              className="bg-[#8B0000] text-[#FFD700] px-4 py-2 rounded-lg text-xs font-bold"
            >
              அனைத்து உற்சவங்களையும் காட்டு
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredEvents.map((event, index) => {
              return (
                <motion.div
                  key={event.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.25, delay: Math.min(index * 0.04, 0.2) }}
                  className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-lg transition-all border border-amber-200/80"
                >
                  {/* Card Header Strip */}
                  <div className="bg-gradient-to-r from-[#700000] via-[#8B0000] to-[#590000] p-5 md:p-6 text-white">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                      
                      <div className="flex items-center gap-2">
                        <span className="bg-[#FFD700] text-[#700000] font-black text-xs px-3 py-1 rounded-lg flex items-center gap-1 shadow-sm">
                          <Calendar className="w-3.5 h-3.5" />
                          {event.date}
                        </span>
                        {event.tamilMonth && (
                          <span className="bg-white/15 text-amber-100 text-xs px-2.5 py-1 rounded-md font-medium border border-white/20">
                            {event.tamilMonth}
                          </span>
                        )}
                      </div>

                      {event.isMegaEvent && (
                        <span className="bg-amber-400 text-[#700000] text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                          <Sparkles className="w-3 h-3" />
                          மகோற்சவ விசேடம்
                        </span>
                      )}

                    </div>

                    <h3 className="text-xl md:text-2xl font-bold text-[#FFD700] tracking-wide mb-1">
                      {event.titleTamil}
                    </h3>
                    <h4 className="text-xs md:text-sm text-gray-200 font-medium">
                      {event.title}
                    </h4>

                    {/* Time & Location Bar */}
                    <div className="flex flex-wrap gap-4 mt-3 pt-3 border-t border-white/15 text-xs text-amber-100">
                      <div className="flex items-center gap-1.5">
                        <Clock className="w-3.5 h-3.5 text-[#FFD700]" />
                        <span>{event.time}</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-[#FFD700]" />
                        <span>{event.locationTamil || event.location}</span>
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 md:p-6">
                    <p className="text-gray-800 text-sm md:text-base leading-relaxed">
                      {event.descriptionTamil}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}

        {/* 12-Day Mahotsavam Schedule Table (Vehicle & Special Events) */}
        <motion.div
          id="mahotsavam-schedule"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-white rounded-2xl shadow-xl overflow-hidden border-2 border-[#FFD700]"
        >
          <div className="bg-gradient-to-r from-[#8B0000] to-[#660000] p-6 text-white flex flex-wrap justify-between items-center gap-4">
            <div>
              <span className="bg-[#FFD700] text-[#8B0000] text-[11px] font-extrabold uppercase px-2.5 py-0.5 rounded-full inline-block mb-1">
                மகோற்சவ அட்டவணை 2027
              </span>
              <h3 className="text-xl md:text-2xl font-bold text-[#FFD700]">
                வருடாந்த மாசி மக மகோற்சவத் திருவிழாக்கள் அட்டவணை (12 திருவிழாக்கள்)
              </h3>
              <p className="text-xs md:text-sm text-gray-200 mt-1">
                கொடியேற்றம் முதல் வைரவர் சாந்தி வரையிலான 12 நாள் உற்சவ திகதிகள் மற்றும் விசேட நிகழ்வுகள்
              </p>
            </div>
            <a
              href="/ubayam"
              className="bg-[#FFD700] text-[#8B0000] px-4 py-2 rounded-xl font-bold hover:bg-[#FFC700] text-xs md:text-sm shadow transition"
            >
              உபயகாரர்கள் விபரம் காண →
            </a>
          </div>

          <div className="p-4 md:p-6 overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="bg-[#FFF8DC] text-[#8B0000] border-b-2 border-[#FFD700] text-xs md:text-sm">
                  <th className="p-3 font-bold w-32">திருவிழா நாள்</th>
                  <th className="p-3 font-bold w-28">திகதி</th>
                  <th className="p-3 font-bold w-64">உற்சவ விபரம்</th>
                  <th className="p-3 font-bold">வாகனம் / விசேட நிகழ்வு</th>
                </tr>
              </thead>
              <tbody className="text-xs md:text-sm divide-y divide-gray-100">
                {[
                  { day: "1ஆம் திருவிழா", date: "12.02.2027", name: "கொடியேற்றம் (Kodiyetram)", event: "தம்ப பூசை & கொடியேற்ற உற்சவம்", highlight: true },
                  { day: "2ஆம் திருவிழா", date: "13.02.2027", name: "இரண்டாம் நாள் திருவிழா", event: "விசேட அபிஷேகம் & உள்வீதி உலா" },
                  { day: "3ஆம் திருவிழா", date: "14.02.2027", name: "மூன்றாம் நாள் திருவிழா", event: "வசந்தமண்டப பூசை & வாகன பவனி" },
                  { day: "4ஆம் திருவிழா", date: "15.02.2027", name: "நான்காம் நாள் திருவிழா", event: "அம்பாள் சிறப்பு அலங்கார தரிசனம்" },
                  { day: "5ஆம் திருவிழா", date: "16.02.2027", name: "ஐந்தாம் நாள் திருவிழா", event: "அன்ன வாகனத்தில் அம்பாள் எழுந்தருளல்" },
                  { day: "6ஆம் திருவிழா", date: "17.02.2027", name: "ஆறாம் நாள் திருவிழா", event: "வெள்ளி ரிஷப வாகன பவனி" },
                  { day: "7ஆம் திருவிழா", date: "18.02.2027", name: "வேட்டைத் திருவிழா", event: "குதிரை வாகனத்தில் அம்பாள் வேட்டைத் திருவிழா" },
                  { day: "8ஆம் திருவிழா", date: "19.02.2027", name: "சப்பரத் திருவிழா (Sapparam)", event: "மின்விளக்கு மலர் சப்பர வீதியுலா காட்சி", highlight: true },
                  { day: "9ஆம் திருவிழா", date: "20.02.2027", name: "தேர்த்திருவிழா (இரதோற்சவம்)", event: "புதிய நவகலச சிற்பத் தேர் மகா இரதோற்சவம்", highlight: true },
                  { day: "10ஆம் திருவிழா", date: "21.02.2027", name: "தீர்த்தத் திருவிழா (Holy Bath)", event: "சந்நிதான தீர்த்தக் கேணியில் தீர்த்தோற்சவம்", highlight: true },
                  { day: "11ஆம் திருவிழா", date: "22.02.2027", name: "பூங்காவனம் (Poongavanam)", event: "வசந்தமண்டப பூங்காவன உலா" },
                  { day: "12ஆம் திருவிழா", date: "23.02.2027", name: "வைரவர் சாந்தி (Vairavar Shanthi)", event: "வைரவர் சாந்தி மகா பிராயச்சித்த அபிஷேகம்" },
                ].map((row, idx) => (
                  <tr 
                    key={idx} 
                    className={`transition hover:bg-amber-50/80 ${
                      row.highlight ? "bg-[#FFF9E6] font-semibold" : idx % 2 === 0 ? "bg-white" : "bg-gray-50/50"
                    }`}
                  >
                    <td className="p-3 font-bold text-[#8B0000]">{row.day}</td>
                    <td className="p-3 text-amber-900 font-semibold">{row.date}</td>
                    <td className="p-3 text-gray-800">{row.name}</td>
                    <td className="p-3 text-gray-600">{row.event}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Year-Round Festivals List (30 Important Celebrations & Pujas from the Official Board) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-16 bg-white rounded-2xl shadow-xl overflow-hidden border border-amber-200"
        >
          <div className="bg-gradient-to-r from-amber-700 via-[#8B0000] to-amber-900 p-6 text-white">
            <h3 className="text-xl md:text-2xl font-bold text-[#FFD700]">
              ஆலயத்தில் வருடம் தோறும் நடைபெறும் முக்கிய விசேட விழாக்கள் & விரதங்கள்
            </h3>
            <p className="text-xs md:text-sm text-amber-100 mt-1">
              அறிவிப்புப் பலகையில் குறிப்பிடப்பட்டுள்ள 30 வகையான விசேட திருவிழாக்கள் மற்றும் பூஜைகள்
            </p>
          </div>

          <div className="p-6">
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {[
                { no: 1, name: "மகோற்சவத் திருவிழா (12 நாட்கள்)" },
                { no: 2, name: "கொடியேற்றத் திருவிழா" },
                { no: 3, name: "வேட்டைத் திருவிழா" },
                { no: 4, name: "சப்பரத் திருவிழா" },
                { no: 5, name: "தேர்த்திருவிழா (இரதோற்சவம்)" },
                { no: 6, name: "தீர்த்தத் திருவிழா" },
                { no: 7, name: "பூங்காவனம்" },
                { no: 8, name: "வைரவர் சாந்தி" },
                { no: 9, name: "மாதாந்த பூஜைகள் (12 மாதங்கள்)" },
                { no: 10, name: "தை மாத அமாவாசை" },
                { no: 11, name: "அபிராமிப்பட்டர் தினம்" },
                { no: 12, name: "மகா சிவராத்திரி" },
                { no: 13, name: "பங்குனித் திங்கள் (5 திங்கட்கள்)" },
                { no: 14, name: "பங்குனி உத்தரம் (திருக்கல்யாணம்)" },
                { no: 15, name: "கும்பாபிஷேக தின விழா" },
                { no: 16, name: "சித்திரை வருடப்பிறப்பு அபிஷேகம்" },
                { no: 17, name: "ஆனி உத்தீரம்" },
                { no: 18, name: "ஆடிப்பூர ருது சாந்தி விழா" },
                { no: 19, name: "வரலட்சுமி விரதம்" },
                { no: 20, name: "நவராத்திரி விழா (10 நாட்கள்)" },
                { no: 21, name: "கௌரி காப்பு தினம் (21 நாட்கள்)" },
                { no: 22, name: "தீபாவளி காலை அபிஷேகம்" },
                { no: 23, name: "கந்தசஷ்டி விரதம் (7 நாட்கள்)" },
                { no: 24, name: "கார்த்திகை விளக்கீடு" },
                { no: 25, name: "விநாயகசஷ்டி விரதம்" },
                { no: 26, name: "திருவெம்பாவை பூஜை (10 நாட்கள்)" },
                { no: 27, name: "நடேஸ்வர பூஜை / மார்கழி திருவாதிரை" },
                { no: 28, name: "கூட்டுப் பிரார்த்தனை பூஜை (52 வாரங்கள்)" },
                { no: 29, name: "நித்திய மூன்று கால பூஜைகள்" },
                { no: 30, name: "விசேட நேர்த்தி உபயங்கள்" },
              ].map((item) => (
                <div 
                  key={item.no}
                  className="bg-[#FFFDF7] p-3 rounded-xl border border-amber-200/60 flex items-center gap-3 hover:border-[#8B0000] hover:shadow-sm transition"
                >
                  <span className="w-7 h-7 bg-[#8B0000] text-[#FFD700] rounded-lg flex items-center justify-center font-bold text-xs shrink-0">
                    {item.no}
                  </span>
                  <span className="text-xs md:text-sm font-semibold text-gray-800">
                    {item.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Daily Schedule Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 bg-gradient-to-r from-[#8B0000] to-[#660000] p-6 md:p-8 rounded-2xl shadow-xl text-white"
        >
          <div className="text-center max-w-2xl mx-auto mb-6">
            <h3 className="text-2xl font-bold text-[#FFD700] mb-2">
              திருவிழாக் கால தினசரி உற்சவ நேரங்கள்
            </h3>
            <p className="text-xs md:text-sm text-gray-200">
              வருடாந்த மகோற்சவ காலங்களில் காலை மற்றும் மாலை வேளைகளில் நடைபெறும் சிறப்பு வழிபாட்டு நேரங்கள்
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <div className="bg-black/20 p-5 rounded-xl border border-white/10">
              <h4 className="text-[#FFD700] text-lg font-bold mb-3 flex items-center gap-2">
                <span>☀️</span> காலை உற்சவ நேரங்கள் (Morning)
              </h4>
              <ul className="space-y-2 text-xs md:text-sm text-amber-50">
                <li className="flex justify-between border-b border-white/10 pb-1.5">
                  <span>அபிஷேகம்</span>
                  <strong className="text-[#FFD700]">காலை 08:00 மணி</strong>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-1.5">
                  <span>தம்ப பூசை</span>
                  <strong className="text-[#FFD700]">காலை 10:30 மணி</strong>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-1.5">
                  <span>வசந்தமண்டப பூசை</span>
                  <strong className="text-[#FFD700]">காலை 11:30 மணி</strong>
                </li>
                <li className="flex justify-between pt-1">
                  <span>காலை உற்சவ பூர்த்தி</span>
                  <strong className="text-[#FFD700]">பகல் 01:00 மணி</strong>
                </li>
              </ul>
            </div>

            <div className="bg-black/20 p-5 rounded-xl border border-white/10">
              <h4 className="text-[#FFD700] text-lg font-bold mb-3 flex items-center gap-2">
                <span>🌙</span> மாலை உற்சவ நேரங்கள் (Evening)
              </h4>
              <ul className="space-y-2 text-xs md:text-sm text-amber-50">
                <li className="flex justify-between border-b border-white/10 pb-1.5">
                  <span>சாயங்கால பூசை</span>
                  <strong className="text-[#FFD700]">மாலை 05:00 மணி</strong>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-1.5">
                  <span>தம்ப பூசை</span>
                  <strong className="text-[#FFD700]">மாலை 06:00 மணி</strong>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-1.5">
                  <span>வசந்தமண்டப பூசை</span>
                  <strong className="text-[#FFD700]">மாலை 07:00 மணி</strong>
                </li>
                <li className="flex justify-between pt-1">
                  <span>மாலை உற்சவ பூர்த்தி</span>
                  <strong className="text-[#FFD700]">இரவு 11:00 மணி</strong>
                </li>
              </ul>
            </div>
          </div>
        </motion.div>

        {/* Festival Posters Section (Dynamically loaded from admin Posters Management) */}
        {posters.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 bg-white rounded-3xl p-6 sm:p-8 border-2 border-[#FFD700] shadow-xl"
          >
            <div className="text-center mb-8">
              <span className="inline-block bg-[#8B0000] text-[#FFD700] text-xs font-bold px-3 py-1 rounded-full mb-2">
                பதிவிறக்க சுவரொட்டிகள் • Downloadable Posters
              </span>
              <h3 className="text-2xl sm:text-3xl font-black text-[#8B0000]">
                திருவிழா & விசேட சுவரொட்டிகள்
              </h3>
              <p className="text-gray-600 text-xs sm:text-sm mt-1">
                நிர்வாக சபையினால் வெளியிடப்படும் உத்தியோகபூர்வ திருவிழா சுவரொட்டிகளைப் பார்வையிடலாம் / தரவிறக்கம் செய்யலாம்
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {posters.map((poster) => {
                const posterUrl = poster.imageUrl || poster.path || "";
                return (
                  <div
                    key={poster.id}
                    className="bg-[#FFFDF5] rounded-2xl overflow-hidden border-2 border-[#FFD700]/70 shadow-md hover:shadow-xl transition-all flex flex-col justify-between group"
                  >
                    <div
                      className="relative aspect-[3/4] overflow-hidden bg-gray-100 cursor-pointer"
                      onClick={() => setSelectedPoster(poster)}
                    >
                      <ImageWithFallback
                        src={posterUrl}
                        alt={poster.title || "Festival Poster"}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                        <span className="bg-[#FFD700] text-[#8B0000] text-xs font-bold px-3 py-1.5 rounded-full shadow">
                          பெரிதாக்க கிளிக் செய்க
                        </span>
                      </div>
                    </div>

                    <div className="p-4 space-y-2.5">
                      <h4 className="font-bold text-gray-900 text-sm line-clamp-1">
                        {poster.title || "திருவிழா சுவரொட்டி"}
                      </h4>
                      <div className="flex items-center justify-between pt-1">
                        <span className="text-[11px] font-semibold text-[#8B0000] uppercase bg-[#FFD700]/30 px-2 py-0.5 rounded">
                          {poster.category || "festival"}
                        </span>
                        <a
                          href={posterUrl}
                          download={poster.fileName || `${poster.title || "temple-poster"}.jpg`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 bg-[#8B0000] text-[#FFD700] hover:bg-[#660000] px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>Download</span>
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        )}

        {/* Poster Modal / Lightbox */}
        {selectedPoster && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedPoster(null)}
          >
            <div
              className="bg-white rounded-2xl overflow-hidden max-w-2xl w-full border-4 border-[#FFD700] shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="bg-[#8B0000] text-white p-4 flex items-center justify-between">
                <h4 className="font-bold text-sm sm:text-base text-[#FFD700]">
                  {selectedPoster.title}
                </h4>
                <button
                  onClick={() => setSelectedPoster(null)}
                  className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-4 flex items-center justify-center max-h-[75vh] overflow-auto bg-black/5">
                <ImageWithFallback
                  src={selectedPoster.imageUrl || selectedPoster.path || ""}
                  alt={selectedPoster.title}
                  className="max-h-[65vh] w-auto object-contain rounded"
                />
              </div>
              <div className="p-4 bg-gray-50 flex justify-end">
                <a
                  href={selectedPoster.imageUrl || selectedPoster.path || ""}
                  download
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#8B0000] text-[#FFD700] px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4" />
                  <span>Download Full Poster</span>
                </a>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
