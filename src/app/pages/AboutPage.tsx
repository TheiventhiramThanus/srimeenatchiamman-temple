import { motion } from "motion/react";

export function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FFF8DC] py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl md:text-5xl text-[#8B0000] mb-4">
            About Our Temple
          </h1>
          <h2 className="text-2xl md:text-3xl text-[#FFD700] mb-2">
            கோவில் வரலாறு
          </h2>
          <div className="w-24 h-1 bg-[#FFD700] mx-auto mt-4"></div>
        </motion.div>

        {/* Temple History - Tamil */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mb-12 bg-white p-8 rounded-lg shadow-lg border-l-8 border-[#8B0000]"
        >
          <h3 className="text-2xl text-[#8B0000] mb-6 flex items-center gap-3">
            <span className="w-12 h-12 bg-[#FFD700] rounded-full flex items-center justify-center text-[#8B0000]">
              ஓம்
            </span>
            கோவில் வரலாறு
          </h3>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              தெட்சிணாமூர்த்தி அருளால் மனம் போற்றப்படும் புனிதத் திருத்தலம் இது. 
              இந்து சமுத்திரத்தின் மத்தியில் சைவ சமய ஒளி வீசும், தமிழ் மொழி, 
              பண்பாடு மற்றும் பாரம்பரியம் செழித்து விளங்கும் திருச் சாவகச்சேரி 
              சங்கத்தானை ஈழவாரியம்பதியுறை அருள்மிகு ஸ்ரீ மீனாட்சி அம்பாள் தேவஸ்தானம்.
            </p>
            <p>
              இத்தலம் பல நூற்றாண்டுகளாக தமிழர்களின் ஆன்மீக மையமாக விளங்கி வருகிறது. 
              அம்பாள் மீனாட்சி அம்மன் இத்தலத்தில் மிகுந்த அருள்பாலித்து வருகிறார். 
              தினமும் நூற்றுக்கணக்கான பக்தர்கள் வருகை தந்து வழிபட்டு செல்கின்றனர்.
            </p>
            <p>
              இக்கோவில் கட்டட அமைப்பு தென்னிந்திய பாரம்பரிய கோவில் கட்டட கலையின் 
              அழகிய உதாரணமாகும். கோபுரத்தின் அழகும், சிற்ப வேலைப்பாடுகளும், 
              உட்புற அமைப்பும் பக்தர்களை வியக்க வைக்கின்றன.
            </p>
          </div>
        </motion.div>

        {/* Temple History - English */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mb-12 bg-white p-8 rounded-lg shadow-lg border-l-8 border-[#FFD700]"
        >
          <h3 className="text-2xl text-[#8B0000] mb-6">Temple History</h3>
          <div className="space-y-4 text-gray-700 leading-relaxed">
            <p>
              The Arulmigu Sri Meenatchi Amman Devasthanam at Chavakachcheri, Sangatthanai, 
              is a sacred shrine blessed by Lord Dakshinamurthy. Located in the heart of the 
              Hindu Ocean, this temple radiates the light of Saivite tradition, Tamil language, 
              culture and heritage.
            </p>
            <p>
              This temple has been serving as the spiritual center for Tamil devotees for 
              several centuries. Goddess Meenatchi Amman blesses this sacred place with her 
              divine grace. Hundreds of devotees visit daily to offer their prayers and 
              receive blessings.
            </p>
            <p>
              The temple architecture is a beautiful example of South Indian traditional 
              temple construction. The gopuram's beauty, intricate sculptures, and interior 
              design inspire awe among devotees.
            </p>
          </div>
        </motion.div>

        {/* Special Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h3 className="text-3xl text-[#8B0000] text-center mb-8">
            சிறப்பு அம்சங்கள்
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-[#8B0000] to-[#660000] p-6 rounded-lg text-white text-center shadow-lg">
              <div className="text-4xl mb-3">🕉️</div>
              <h4 className="text-[#FFD700] text-xl mb-2">சைவ பாரம்பரியம்</h4>
              <p className="text-sm">Ancient Saivite Tradition and Heritage</p>
            </div>
            <div className="bg-gradient-to-br from-[#FF9933] to-[#FFD700] p-6 rounded-lg text-white text-center shadow-lg">
              <div className="text-4xl mb-3">🪔</div>
              <h4 className="text-[#8B0000] text-xl mb-2">தினசரி பூசைகள்</h4>
              <p className="text-sm text-[#8B0000]">Daily Ritual Worship and Offerings</p>
            </div>
            <div className="bg-gradient-to-br from-[#FFD700] to-[#FFC700] p-6 rounded-lg text-white text-center shadow-lg">
              <div className="text-4xl mb-3">🎊</div>
              <h4 className="text-[#8B0000] text-xl mb-2">வருடாந்த திருவிழா</h4>
              <p className="text-sm text-[#8B0000]">Grand Annual Festival Celebrations</p>
            </div>
          </div>
        </motion.div>

        {/* Quote Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center max-w-3xl mx-auto"
        >
          <div className="bg-gradient-to-r from-[#8B0000] to-[#660000] p-8 rounded-lg shadow-2xl">
            <p className="text-2xl md:text-3xl text-[#FFD700] italic mb-4">
              "மேன்மை கொள் சைவ நீதி விளங்குக உலகமெல்லாம்"
            </p>
            <p className="text-white">
              May the sublime path and righteousness of Saivism shine throughout the world
            </p>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
