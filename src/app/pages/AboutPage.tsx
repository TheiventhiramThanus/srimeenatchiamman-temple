import { Calendar, Landmark, Sparkles } from "lucide-react";

const HISTORICAL_MILESTONES = [
  {
    year: "1864",
    titleTamil: "ஆலயத் தோற்றம்",
    titleEnglish: "Sacred Origin",
    desc: "பூநகரி ஆறுமுகம் சிவனடியார் மற்றும் மனைவி இலட்சுமி ஆகியோரின் பக்தியால், அம்பிகை மாங்கனி அளித்து வெளிப்படுத்திய இடத்தில் கார்த்திகை மாத திருவோண நட்சத்திரத்தில் சிறிய ஆலயம் அமைக்கப்பட்டது.",
  },
  {
    year: "1885",
    titleTamil: "கல்வெட்டுப் புனருத்தாரணம்",
    titleEnglish: "Stone Renovation",
    desc: "கல்வெட்டுச் சான்றுபடி ஆலயம் புனருத்தாரணம் செய்யப்பட்டு, கல்லினால் அர்த்தமண்டபம், மகாமண்டபம் மற்றும் மரத்தூண்களால் தரிசன மண்டபம் அமைக்கப்பட்டது.",
  },
  {
    year: "1933 - 1935",
    titleTamil: "மண்டபக் கூரை இணைப்பு",
    titleEnglish: "Mandapam Extension",
    desc: "தரிசன மண்டபக் கூரை நீட்டப்பட்டு அலங்கார மண்டபக் கூரையுடன் அழகுற இணைக்கப்பட்டது.",
  },
  {
    year: "1947",
    titleTamil: "திருமஞ்சனக் கிணறு",
    titleEnglish: "Sacred Temple Well",
    desc: "ஆலயத்தின் உள்வீதியில் தர்மகர்த்தா திரு. சின்னத்தம்பி நாகமணி அவர்களால் திருமஞ்சனக் கிணறு அமைக்கப்பட்டது.",
  },
  {
    year: "1967",
    titleTamil: "காண்டாமணி பிரதிஷ்டை",
    titleEnglish: "Sacred Temple Bell (163.3 kg)",
    desc: "மாசி மாத சுப வேளையில், தாவடி சிற்பி திரு. கா. சோமசுந்தரம் அவர்களால் 300 இறாத்தல் (163.3 kg) எடையில் உருக்கி வார்க்கப்பட்ட காண்டாமணி ஏற்றப்பட்டது.",
  },
  {
    year: "2000 - 2005",
    titleTamil: "மீளுருவாக்கம் & கும்பாபிஷேகம்",
    titleEnglish: "Restoration & Kumbabishekam",
    desc: "2000ஆம் ஆண்டு யுத்த அழிவின் பின் பக்தர்களின் அயராத முயற்சியால் 2004 சித்திரைப் புத்தாண்டின் பின் புனருத்தாரணம் செய்யப்பட்டு 2005இல் மகா கும்பாபிஷேகம் நிகழ்த்தப்பட்டது.",
  },
];

export function AboutPage() {
  return (
    <div className="min-h-screen bg-[#FFF8DC] py-12 md:py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-[#8B0000]/10 text-[#8B0000] px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold mb-3 border border-[#8B0000]/20">
            <Landmark className="w-4 h-4" />
            <span>நூற்றாண்டு கண்ட திருத்தலம் • Since 1864</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-[#8B0000] mb-3">
            ஆலய வரலாறு
          </h1>
          <h2 className="text-xl md:text-2xl font-semibold text-amber-700 mb-2">
            History of Sri Meenatchi Amman Devasthanam
          </h2>
          <div className="w-24 h-1 bg-[#FFD700] mx-auto mt-4"></div>
        </div>

        {/* Devotional Invocation Verse */}
        <div className="max-w-3xl mx-auto mb-10 bg-gradient-to-br from-[#8B0000] to-[#660000] p-6 sm:p-8 rounded-2xl shadow-xl border-2 border-[#FFD700] text-center text-white">
          <Sparkles className="w-6 h-6 text-[#FFD700] mx-auto mb-3" />
          <div className="space-y-1.5 text-base sm:text-lg md:text-xl font-bold text-[#FFD700] leading-relaxed">
            <p>மூலப்பொருளாய் முளைத்தவள் சக்தி</p>
            <p>முப்பெரும் தேவியாய் திளைத்தவள் சக்தி</p>
            <p>பாடிப் பரவி போற்றுவோம் சக்தி</p>
            <p>பக்தர் எமக்கருள் பாலிப்பாய் சக்தி</p>
          </div>
        </div>

        {/* Temple History - Tamil */}
        <div className="max-w-4xl mx-auto mb-12 bg-white p-6 sm:p-8 md:p-10 rounded-2xl shadow-lg border-l-8 border-[#8B0000]">
          <h3 className="text-2xl font-bold text-[#8B0000] mb-6 flex items-center gap-3">
            <span className="w-11 h-11 bg-[#FFD700] rounded-full flex items-center justify-center text-[#8B0000] text-base font-black shrink-0">
              ஓம்
            </span>
            <span>ஈழவாரியம்பதியுறை ஸ்ரீ மீனாட்சி அம்பாள் ஆலய வரலாறு</span>
          </h3>

          <div className="space-y-5 text-gray-700 leading-relaxed text-sm sm:text-base text-justify">
            <p>
              “சக்தி பின்னமிலான் எங்கள் பிரான்” என சைவசித்தாந்தம் குறிப்பிடுகின்றது.
              சிவனிலிருந்து பிரிப்பு இல்லாதவளாகிய எம் அன்னை தில்லையிற் சிவகாமி,
              திருக்கடவூரில் அபிராமி, காஞ்சியில் காமாட்சி எனக் கோயில் கொண்டு
              எழுந்தருளி பக்தர் வினை தீர்க்கிறாள். அந்த வகையில் தென்மராட்சியின்
              சாவகச்சேரிப் பதியிலே சாதனை நிறைந்த சங்கத்தானையில் ஸ்ரீ மீனாட்சியம்மையாக
              வீற்றிருந்து அருளாட்சி புரியும் எம் அம்மையின் அருட்திறமும் ஆலய
              வரலாறும் எமது வார்த்தைகளால் அளக்கப்பட முடியாதது.
            </p>

            <p>
              நூற்றாண்டு வரலாறு கண்ட தொன்மைச் சான்றும் சிறப்புடையது எம் ஆலயத்தின்
              வரலாறு. பூநகரியைப் பூர்வீகமாகக் கொண்ட ஆறுமுகம் சிவனடியார் மற்றும்
              அவரது மனைவி இலட்சுமி என்போர் சங்கத்தானை ஈழவாரியம்பதியிற் குடியேறி
              வாழ்ந்து வரும் காலத்திலே, புராண படனப் படிப்பில் ஈடுபாடு கொண்டு
              சங்கத்தானை முருகன் கோயிலில் நடைபெற்று வந்த புராணப் படிப்பிலே
              பங்குபற்றி வந்தனர். அக்காலத்திலே அவரின் கனவுக்கன்னியாகிய
              மீனாட்சியம்மை அவரைத் தன் பக்கம் திருப்பி, அவரது காணியிலேயே தனக்கு
              ஓர் ஆலயம் அமைப்பதற்கான சம்மதத்தையும் வழங்கினாள்.
            </p>

            <p>
              அம்பிகையின் திருவருள்படி அவள் மாங்கனி அளித்து வெளிப்படுத்திய
              இடத்திலேயே கர்ப்பக்கிரகம் அமையுமாறு 1864ஆம் ஆண்டு கார்த்திகை மாத
              திருவோண நட்சத்திரத்திலே சிறியதொரு ஆலயத்தை அமைத்து பூசை வழிபாட்டில்
              ஈடுபட்டனர். சங்கத்தானை பதியிலே அதிக நிலபுலங்களுக்கு உரித்துடையவரான
              ஆறுமுகம் சிவனடியாரால் ஆரம்பிக்கப்பட்ட இப்பணியில் திரு. தாம்பாப்பிள்ளை
              சின்னத்தம்பி என்பவரும் இணைந்து ஆலயத்திற்குக் காணி வழங்கினார்.
              அத்தோடு திருமதி. அவுராம்பிள்ளை சவுரி சிமியோன்-தங்கம் அவர்களும் ஒரு
              பகுதி இனாமாகவும், மறுபகுதி ரூ.100/-க்கும் நாலே கால் பரப்பு காணியை
              வழங்கினார்கள்.
            </p>

            <p>
              1885ஆம் ஆண்டிலே ஆலயம் புனருத்தாரணம் செய்யப்பட்டதாகக் கல்வெட்டுச்
              சான்று கூறுகின்றது. அர்த்தமண்டபம் மற்றும் மகாமண்டபம் கல்லினாலும்,
              தரிசன மண்டபம் மரத்தினால் செய்யப்பட்ட தூண்களாலும், அலங்கார மண்டபம்
              ஆறு தூண்களுடன் மண் தரையாகவும் அமைக்கப்பட்டிருந்ததாக
              அறியக்கிடக்கின்றது. பின்னர் 1933–1935இல் தரிசன மண்டபக் கூரையை நீட்டி
              அலங்கார மண்டபக் கூரையுடன் இணைத்தனர். 1947இல் ஆலயத்தின் உள்வீதியில்
              திருமஞ்சனக் கிணறு தர்மகர்த்தா திரு. சின்னத்தம்பி நாகமணி அவர்களால்
              அமைக்கப்பட்டது.
            </p>

            <p>
              “கணிர் கணிர்” என வேளை தவறாது ஒலித்து பக்தர்களைப் பரவசமடையச்
              செய்யும் காண்டாமணி 1967 மாசி மாத சுப வேளையில் ஏற்றப்பட்டது. இம்மணி
              தாவடி சிற்பி திரு. கா. சோமசுந்தரம் அவர்களால் 300 இறாத்தல் (163.3 kg)
              எடையில் உருக்கி வார்க்கப்பட்டதாகும்.
            </p>

            <p>
              2000ஆம் ஆண்டு யுத்தத்தினால் ஆலயத்திற்குப் பேரழிவு ஏற்பட்டபோதிலும்,
              பக்தர்களின் அயராத முயற்சியின் பலனாக 2004ஆம் ஆண்டு சித்திரைப்
              புத்தாண்டின் பின் புனருத்தாரணம் செய்யப்பட்டு, 2005இல் மகா
              கும்பாபிஷேகம் நிகழ்த்தப்பட்டது.
            </p>

            <p>
              ஆண்டுதோறும் வளர்ந்து வரும் ஆலயத் திருப்பணிகள் போல் நாளும் நாளும்
              அன்னையின் அருளாட்சியும் பெருகுகிறது. நாடெங்கிலும் செறிந்து வாழும்
              பக்தர் கூட்டங்கள் உற்சவ காலங்களில் அன்னையின் வாசலை நாடி ஓடி வந்து
              தத்தமது தேவைகளை விண்ணப்பித்து நிறைவேற்றுகின்றனர்.
            </p>

            <p className="font-bold text-[#8B0000] pt-2">
              வேண்டுவார் வேண்டுவதை ஈயும் தயாநிதியாகிய பராசக்தியின் அம்சமான
              ஸ்ரீ மீனாட்சியம்மையின் அருளை வேண்டி இறைஞ்சி நிற்போமாக!
            </p>
          </div>
        </div>

        {/* Historical Milestones Timeline */}
        <div className="max-w-5xl mx-auto mb-12">
          <div className="text-center mb-8">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#8B0000] mb-2">
              வரலாற்று மைல்கற்கள் (Historical Milestones)
            </h3>
            <div className="w-20 h-1 bg-[#FFD700] mx-auto"></div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {HISTORICAL_MILESTONES.map((item) => (
              <div
                key={item.year}
                className="bg-white rounded-xl p-6 shadow-md border-t-4 border-[#8B0000] hover:shadow-xl transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="inline-flex items-center gap-1.5 bg-[#FFF8DC] text-[#8B0000] border border-[#FFD700] px-3 py-1 rounded-full text-xs font-black mb-3">
                    <Calendar className="w-3.5 h-3.5" />
                    <span>{item.year}</span>
                  </div>
                  <h4 className="text-lg font-bold text-[#8B0000] mb-0.5">
                    {item.titleTamil}
                  </h4>
                  <p className="text-xs font-semibold text-amber-700 mb-3">
                    {item.titleEnglish}
                  </p>
                  <p className="text-sm text-gray-700 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Temple History - English */}
        <div className="max-w-4xl mx-auto mb-12 bg-white p-6 sm:p-8 md:p-10 rounded-2xl shadow-lg border-l-8 border-[#FFD700]">
          <h3 className="text-2xl font-bold text-[#8B0000] mb-6">
            Temple History (English)
          </h3>
          <div className="space-y-4 text-gray-700 leading-relaxed text-sm sm:text-base text-justify">
            <p>
              As proclaimed in Saiva Siddhanta, “Shakti is inseparable from the
              Supreme Lord.” Goddess Parashakti manifests as Sivakami in
              Chidambaram, Abhirami in Thirukadavur, and Kamakshi in Kanchipuram
              to remove the afflictions of devotees. Similarly, at Sangatthanai
              Eelavariyampathi in the Chavakachcheri region of Thenmarachchi,
              Jaffna, Mother Meenatchi Amman reigns gracefully as Sri Meenatchi
              Amman, whose divine glory cannot be fully measured by words.
            </p>
            <p>
              Bearing over a century of sacred heritage, the temple’s origin is
              deeply rooted in devotion. Arumugam Sivanadiyar, originally from
              Poonakari, settled in Sangatthanai with his wife Ilatchumi and was
              devoted to Purana recitals at the Sangatthanai Murugan Temple.
              Revealing herself in his vision, Goddess Meenatchi Amman directed
              him to build a shrine on his own land, marking the sanctum
              sanctorum spot with a sacred mango fruit. In 1864, during the
              auspicious Thiruvonam star of the Karthigai month, a modest shrine
              was consecrated for daily worship.
            </p>
            <p>
              Joining Arumugam Sivanadiyar in this noble endeavor, Mr.
              Thambappillai Chinnathamby generously donated land for the temple.
              Additionally, Mrs. Avurampillai Savuri Simiyon-Thangam contributed
              four-and-a-quarter parappu of land — part as a free endowment and
              the remainder for 100 rupees.
            </p>
            <p>
              Stone inscriptions record the temple’s renovation in 1885, with the
              Artha Mandapam and Maha Mandapam built of stone, the Dharisana
              Mandapam supported by wooden pillars, and the Alankara Mandapam
              featuring six pillars. Between 1933 and 1935, the roof of the
              Dharisana Mandapam was extended and joined with the Alankara
              Mandapam. In 1947, the sacred bathing well (Thirumanjana Kinaru)
              in the inner courtyard was constructed by trustee Mr. Chinnathamby
              Nagamani.
            </p>
            <p>
              In the auspicious month of Masi in 1967, a magnificent temple bell
              (Kandanmani) weighing 300 pounds (163.3 kg), cast by renowned
              sculptor Mr. K. Somasundaram of Thavadi, was installed, continuing
              to resonate across Sangatthanai during every pooja.
            </p>
            <p>
              Despite suffering severe destruction due to the war in 2000, the
              unwavering faith and dedicated efforts of devotees enabled the
              temple’s reconstruction following the Tamil New Year in 2004,
              culminating in the grand Maha Kumbabishekam in 2005. Today,
              devotees from across the island and abroad gather during festivals
              to seek the boundless blessings of Mother Sri Meenatchi Amman.
            </p>
          </div>
        </div>

        {/* Special Features */}
        <div className="max-w-4xl mx-auto">
          <h3 className="text-2xl sm:text-3xl font-bold text-[#8B0000] text-center mb-8">
            சிறப்பு அம்சங்கள்
          </h3>
          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-[#8B0000] to-[#660000] p-6 rounded-xl text-white text-center shadow-lg">
              <div className="text-4xl mb-3">🕉️</div>
              <h4 className="text-[#FFD700] text-xl font-bold mb-2">
                சைவ பாரம்பரியம்
              </h4>
              <p className="text-sm text-gray-100">
                1864 முதல் தொடரும் சைவ மரபும் ஆன்மீகப் பாரம்பரியமும்
              </p>
            </div>
            <div className="bg-gradient-to-br from-[#FF9933] to-[#FFD700] p-6 rounded-xl text-white text-center shadow-lg">
              <div className="text-4xl mb-3">🔔</div>
              <h4 className="text-[#8B0000] text-xl font-bold mb-2">
                வரலாற்றுச் சின்னங்கள்
              </h4>
              <p className="text-sm text-[#8B0000] font-medium">
                1885 கல்வெட்டு, 1947 திருமஞ்சனக் கிணறு, 1967 காண்டாமணி
              </p>
            </div>
            <div className="bg-gradient-to-br from-[#FFD700] to-[#FFC700] p-6 rounded-xl text-white text-center shadow-lg">
              <div className="text-4xl mb-3">🎊</div>
              <h4 className="text-[#8B0000] text-xl font-bold mb-2">
                வருடாந்த மகோற்சவம்
              </h4>
              <p className="text-sm text-[#8B0000] font-medium">
                பக்தர்கள் நாடி வரும் மாசி மக மகோற்சவத் திருவிழாக்கள்
              </p>
            </div>
          </div>
        </div>

        {/* Quote Section */}
        <div className="mt-14 text-center max-w-3xl mx-auto">
          <div className="bg-gradient-to-r from-[#8B0000] to-[#660000] p-8 rounded-2xl shadow-2xl border border-[#FFD700]/40">
            <p className="text-2xl md:text-3xl text-[#FFD700] italic font-semibold mb-4">
              "மேன்மை கொள் சைவ நீதி விளங்குக உலகமெல்லாம்"
            </p>
            <p className="text-white text-sm sm:text-base">
              May the sublime path and righteousness of Saivism shine throughout
              the world
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
