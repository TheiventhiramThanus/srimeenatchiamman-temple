import { motion } from "motion/react";
import { Sunrise, Sunset, Clock, Sun, FileText, CheckCircle2, Phone } from "lucide-react";
import { Link } from "react-router";
import { useEffect, useState } from "react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { poojaTimingsAPI, onTempleDataChange } from "../utils/api";

export function PoojaTimingsPage() {
  const defaultNithyaPoojas = [
    {
      session: "காலை பூஜை (Morning Pooja)",
      time: "7:30 AM – 8:30 AM",
      icon: <Sunrise className="w-8 h-8 text-[#FFD700]" />,
      desc: "விடியற்காலை அபிஷேகம், மலர் அலங்காரம், காலை சந்தி பூசை மற்றும் தீபாராதனை",
      englishDesc: "Morning Abhishekam, floral alankaram, and morning rituals",
      bg: "from-[#8B0000] to-[#A52A2A]",
    },
    {
      session: "மதிய பூஜை (Noon Pooja)",
      time: "11:00 AM – 12:00 PM",
      icon: <Sun className="w-8 h-8 text-[#8B0000]" />,
      desc: "உச்சிகால பூசை, நிவேதன நைவேத்தியம் மற்றும் மகாதீபாராதனை",
      englishDesc: "Midday Pooja, sacred Naivedyam offerings, and Maha Deeparadhana",
      bg: "from-[#FFD700] to-[#FFA500]",
      textColor: "text-[#8B0000]",
    },
    {
      session: "மாலை பூஜை (Evening Pooja)",
      time: "5:00 PM – 6:00 PM",
      icon: <Sunset className="w-8 h-8 text-[#FFD700]" />,
      desc: "சாயரட்சை பூசை, தீபாராதனை, பக்தி பஜனை மற்றும் இரவு அர்த்தஜாம வழிபாடு",
      englishDesc: "Evening Sayaratchai Pooja, Deeparadhana, and closing rituals",
      bg: "from-[#660000] to-[#8B0000]",
    },
  ];

  const [nithyaPoojas, setNithyaPoojas] = useState(defaultNithyaPoojas);

  const loadTimings = () => {
    poojaTimingsAPI
      .getAll()
      .then((res) => {
        if (res.timings && res.timings.length > 0) {
          const mapped = (res.timings as any[])
            .filter((t) => t.active !== false)
            .map((t, idx) => {
              const isNoon =
                String(t.name || "").toLowerCase().includes("noon") ||
                idx === 1;
              const isEvening =
                String(t.name || "").toLowerCase().includes("evening") ||
                idx === 2;
              return {
                session: t.nameTamil ? `${t.nameTamil} (${t.name})` : t.name,
                time: t.time || "",
                icon: isNoon ? (
                  <Sun className="w-8 h-8 text-[#8B0000]" />
                ) : isEvening ? (
                  <Sunset className="w-8 h-8 text-[#FFD700]" />
                ) : (
                  <Sunrise className="w-8 h-8 text-[#FFD700]" />
                ),
                desc: t.descriptionTamil || t.description || "",
                englishDesc: t.description || "",
                bg: isNoon
                  ? "from-[#FFD700] to-[#FFA500]"
                  : isEvening
                    ? "from-[#660000] to-[#8B0000]"
                    : "from-[#8B0000] to-[#A52A2A]",
                textColor: isNoon ? "text-[#8B0000]" : undefined,
              };
            });
          if (mapped.length > 0) {
            setNithyaPoojas(mapped);
          }
        }
      })
      .catch(() => {
        // Fallback to default timings
      });
  };

  useEffect(() => {
    loadTimings();

    const unsubscribe = onTempleDataChange((col) => {
      if (!col || col === "poojaTimings") {
        loadTimings();
      }
    });

    return unsubscribe;
  }, []);

  const offeringsFees = [
    { id: 1, nameTamil: "பூசையில் படம் எடுத்தல்", nameEnglish: "Taking Photo during Pooja", fee: "ரூ. 500" },
    { id: 2, nameTamil: "குழந்தை எடுத்தல்", nameEnglish: "Child Blessing Ritual", fee: "ரூ. 300" },
    { id: 3, nameTamil: "குழந்தைக்குப் பால் பருக்கல்", nameEnglish: "First Feeding / Milk Feeding", fee: "ரூ. 300" },
    { id: 4, nameTamil: "காவடி எடுத்தல்", nameEnglish: "Kavadi Offering", fee: "பரிபாலன சபையுடன் தொடர்பு கொள்ளவும்" },
    { id: 5, nameTamil: "பால் செம்பு எடுத்தல்", nameEnglish: "Milk Pot Offering (Paal Sembu)", fee: "ரூ. 100" },
    { id: 6, nameTamil: "பூசை கட்டுதல்", nameEnglish: "Special Pooja Booking", fee: "ரூ. 300" },
    { id: 7, nameTamil: "காது குத்துதல்", nameEnglish: "Ear Piercing Ceremony", fee: "ரூ. 300" },
    { id: 8, nameTamil: "கற்பூரச் சட்டி எடுத்தல்", nameEnglish: "Camphor Pot Offering", fee: "ரூ. 50" },
    { id: 9, nameTamil: "பொங்கல் பொங்குதல்", nameEnglish: "Pongal Cooking Offering", fee: "ரூ. 100" },
  ];

  const tamilMonths = [
    { month: "தை", morning: "✓", noon: "✓", evening: "✓" },
    { month: "மாசி", morning: "✓", noon: "✓", evening: "✓" },
    { month: "பங்குனி", morning: "✓", noon: "✓", evening: "✓" },
    { month: "சித்திரை", morning: "✓", noon: "✓", evening: "✓" },
    { month: "வைகாசி", morning: "✓", noon: "✓", evening: "✓" },
    { month: "ஆனி", morning: "✓", noon: "✓", evening: "✓" },
    { month: "ஆடி", morning: "✓", noon: "✓", evening: "✓" },
    { month: "ஆவணி", morning: "✓", noon: "✓", evening: "✓" },
    { month: "புரட்டாதி", morning: "✓", noon: "✓", evening: "✓" },
    { month: "ஐப்பசி", morning: "✓", noon: "✓", evening: "✓" },
    { month: "கார்த்திகை", morning: "✓", noon: "✓", evening: "✓" },
    { month: "மார்கழி", morning: "✓", noon: "✓", evening: "✓" },
  ];

  return (
    <div className="min-h-screen bg-[#FFF8DC] py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-block bg-[#8B0000] text-[#FFD700] px-4 py-1 rounded-full text-xs font-bold mb-3">
            பதிவு இலக்கம்: HA/05/JA/648
          </div>
          <h1 className="text-4xl md:text-5xl text-[#8B0000] font-bold mb-3">
            நித்திய & மாத பூசை நேரங்கள்
          </h1>
          <h2 className="text-2xl md:text-3xl text-[#FFD700] font-semibold mb-2">
            Daily & Monthly Pooja Timings
          </h2>
          <div className="w-24 h-1 bg-[#8B0000] mx-auto mt-4 mb-4"></div>
          <p className="text-gray-800 max-w-2xl mx-auto font-medium">
            ஈழவாரியம்பதியுறை ஸ்ரீ மீனாட்சி அம்பாள் தேவஸ்தானத்தில் வருடம் தோறும் தவறாது நடைபெறும் நித்திய, மாத மற்றும் விசேட பூஜைகள்.
          </p>
        </motion.div>

        {/* Nithya Pooja 3 Main Timings Cards */}
        <div className="max-w-5xl mx-auto mb-16 grid md:grid-cols-3 gap-6">
          {nithyaPoojas.map((pooja, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15 }}
              className={`rounded-2xl p-6 shadow-xl border-4 ${
                pooja.textColor ? "bg-gradient-to-br from-[#FFF8DC] to-[#FFD700] border-[#8B0000]" : "bg-gradient-to-br from-[#8B0000] to-[#660000] text-white border-[#FFD700]"
              }`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="w-14 h-14 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center">
                  {pooja.icon}
                </div>
                <div className={`px-3 py-1 rounded-full text-xs font-bold ${
                  pooja.textColor ? "bg-[#8B0000] text-[#FFD700]" : "bg-[#FFD700] text-[#8B0000]"
                }`}>
                  தினசரி பூஜை
                </div>
              </div>

              <h3 className={`text-xl font-bold mb-2 ${pooja.textColor ? "text-[#8B0000]" : "text-[#FFD700]"}`}>
                {pooja.session}
              </h3>

              <div className={`flex items-center gap-2 text-lg font-bold mb-4 p-2 rounded-lg ${
                pooja.textColor ? "bg-white/80 text-[#8B0000]" : "bg-black/30 text-white"
              }`}>
                <Clock className="w-5 h-5 text-[#FFD700]" />
                <span>{pooja.time}</span>
              </div>

              <p className={`text-sm leading-relaxed ${pooja.textColor ? "text-gray-800" : "text-gray-100"}`}>
                {pooja.desc}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Monthly Pooja Grid & Overview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto mb-16 bg-white rounded-2xl shadow-xl overflow-hidden border-4 border-[#FFD700]"
        >
          <div className="bg-gradient-to-r from-[#8B0000] to-[#660000] p-6 text-white flex flex-wrap justify-between items-center gap-4">
            <div>
              <h3 className="text-2xl font-bold text-[#FFD700]">மாத பூஜைகள் (Monthly Poojas)</h3>
              <p className="text-sm text-gray-200">12 தமிழ் மாதங்களிலும் காலை, மதியம், மாலை விசேட வழிபாடுகள்</p>
            </div>
            <Link
              to="/ubayam"
              className="bg-[#FFD700] text-[#8B0000] px-5 py-2.5 rounded-lg font-bold hover:bg-[#FFC700] transition-all text-sm shadow-md"
            >
              உபயகாரர்கள் விபரம் காண்க →
            </Link>
          </div>

          <div className="p-6 overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FFF8DC] text-[#8B0000] border-b-2 border-[#FFD700]">
                  <th className="p-3 font-bold">தமிழ் மாதம்</th>
                  <th className="p-3 font-bold">காலை பூஜை (7.30 - 8.30)</th>
                  <th className="p-3 font-bold">மதிய பூஜை (11.00 - 12.00)</th>
                  <th className="p-3 font-bold">மாலை பூஜை (5.00 - 6.00)</th>
                </tr>
              </thead>
              <tbody>
                {tamilMonths.map((row, idx) => (
                  <tr key={idx} className="border-b border-gray-100 hover:bg-[#FFF8DC]/50 transition-colors">
                    <td className="p-3 font-bold text-[#8B0000]">{row.month} மாதம்</td>
                    <td className="p-3 text-green-700 font-semibold"><CheckCircle2 className="w-5 h-5 inline text-green-600 mr-1" /> நடைபெறும்</td>
                    <td className="p-3 text-green-700 font-semibold"><CheckCircle2 className="w-5 h-5 inline text-green-600 mr-1" /> நடைபெறும்</td>
                    <td className="p-3 text-green-700 font-semibold"><CheckCircle2 className="w-5 h-5 inline text-green-600 mr-1" /> நடைபெறும்</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Offerings and Services Fee Structure */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto mb-16 bg-white rounded-2xl shadow-xl overflow-hidden border-4 border-[#8B0000]"
        >
          <div className="bg-gradient-to-r from-[#FFD700] to-[#FFC700] p-6 text-[#8B0000]">
            <h3 className="text-2xl font-bold flex items-center gap-2">
              <FileText className="w-7 h-7" />
              விசேட உபயங்கள் & நேர்த்திகளுக்கான கட்டண விபரம்
            </h3>
            <p className="text-sm text-gray-800 mt-1">
              ஆலயத்தில் செய்யப்படும் விசேட நேர்த்திகள், அபிஷேகம் மற்றும் வழிபாடுகளுக்கான உத்தியோகபூர்வ கட்டணங்கள்
            </p>
          </div>

          <div className="p-6">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#8B0000] text-[#FFD700]">
                    <th className="p-3 font-bold w-16">இல.</th>
                    <th className="p-3 font-bold">நேர்த்தி / வழிபாட்டு சேவை</th>
                    <th className="p-3 font-bold">Service Name</th>
                    <th className="p-3 font-bold text-right">கட்டணம் (ரூபா)</th>
                  </tr>
                </thead>
                <tbody>
                  {offeringsFees.map((item, idx) => (
                    <tr key={item.id} className={`border-b border-gray-200 ${idx % 2 === 0 ? "bg-[#FFF8DC]/30" : "bg-white"} hover:bg-[#FFD700]/10`}>
                      <td className="p-3 font-bold text-gray-700">{item.id}</td>
                      <td className="p-3 font-semibold text-[#8B0000]">{item.nameTamil}</td>
                      <td className="p-3 text-gray-700 text-sm">{item.nameEnglish}</td>
                      <td className="p-3 text-right font-bold text-[#8B0000]">
                        <span className="bg-[#FFD700]/30 px-3 py-1 rounded-full border border-[#FFD700]">
                          {item.fee}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </motion.div>

        {/* Receipt and Committee Contact Banner */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto bg-gradient-to-r from-[#8B0000] to-[#660000] text-white p-8 rounded-2xl shadow-2xl border-4 border-[#FFD700]"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h4 className="text-2xl font-bold text-[#FFD700] mb-3">காணிக்கை & பற்றுச்சீட்டு அறிவித்தல்</h4>
              <p className="text-sm leading-relaxed mb-4 text-gray-100">
                பூஜைகள், அபிஷேகங்கள், உற்சவங்கள், நேர்த்திக்கடன்கள், அன்பளிப்புக்கள் செய்கின்ற அடியார்கள் பரிபாலன சபையுடன் தொடர்பு கொண்டு அதற்கான பணத்தினைச் செலுத்தி பற்றுச்சீட்டினைப் (Receipt) பெற்றுக் கொள்ளுமாறு கேட்டுக்கொள்கின்றோம்.
              </p>
              <div className="bg-white/10 p-3 rounded-lg border border-[#FFD700]/40 text-sm text-[#FFD700] font-semibold">
                ✓ அர்ச்சனை சீட்டை பெற்று அர்ச்சனை செய்யவும். - ஆலய பரிபாலன சபையினர்
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-[#FFD700]/40">
              <h5 className="text-lg font-bold text-[#FFD700] mb-4 flex items-center gap-2">
                <Phone className="w-5 h-5" /> பரிபாலன சபை தொடர்பு எண்கள்:
              </h5>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center border-b border-white/10 pb-2">
                  <span>தலைவர்:</span>
                  <a href="tel:0773288229" className="text-[#FFD700] font-bold hover:underline">077 328 8229</a>
                </div>
                <div className="flex justify-between items-center border-b border-white/10 pb-2">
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
        </motion.div>
      </div>
    </div>
  );
}
