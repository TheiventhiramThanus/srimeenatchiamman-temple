export interface DefaultFestivalEvent {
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
  status?: string;
}

export const DEFAULT_EVENTS: DefaultFestivalEvent[] = [
  {
    id: "thiruvempavai-2026",
    title: "Margazhi Thiruvempavai 10-Day Festival",
    titleTamil: "மார்கழி திருவெம்பாவை உற்சவ பெருவிழா (10 நாட்கள்)",
    category: "viratham",
    date: "16.12.2026 - 25.12.2026",
    tamilMonth: "மார்கழி மாதம்",
    time: "அதிகாலை 04:30 AM",
    description:
      "Sacred Margazhi dawn pooja singing Saint Manikkavacakar's Thiruvempavai followed by daily morning divine procession.",
    descriptionTamil:
      "மாணிக்கவாசக சுவாமிகள் அருளிய திருவெம்பாவை பதிகங்கள் ஓதப்பட்டு, அதிகாலை திருவெம்பாவை விசேட அபிஷேகம் மற்றும் அம்பாள் திருவீதியுலா பக்திபூர்வமாக நடைபெறும்.",
    location: "Devasthanam Sannithi",
    locationTamil: "தேவஸ்தான சந்நிதி & உள்வீதி",
    status: "upcoming",
  },
  {
    id: "nateswara-2027",
    title: "Margazhi Thiruvaathirai & Sri Nateswara Abhishekam",
    titleTamil: "மார்கழி திருவாதிரை நடேஸ்வர விசேட பூஜை & அபிஷேகம்",
    category: "special",
    date: "02.01.2027",
    tamilMonth: "மார்கழி திருவாதிரை",
    time: "காலை 05:00 AM",
    description:
      "Auspicious Arudra Darisanam and Maha Abhishekam for Sri Nataraja and Goddess Sivakami with special deepa aradhana.",
    descriptionTamil:
      "ஆருத்ரா தரிசன நன்னாளில் அருள்மிகு நடராஜப் பெருமான் மற்றும் சிவகாமியம்பாளுக்கு பஞ்சாமிர்த மகா அபிஷேகம் மற்றும் ஆருத்ரா தரிசன விசேட தீபாராதனை நடைபெறும்.",
    location: "Sri Nataraja Sannithi",
    locationTamil: "நடராஜர் சந்நிதி",
    status: "upcoming",
  },
  {
    id: "thai-amavasai-2027",
    title: "Thai Amavasai & Abhirami Bhattar Day Deepa Pooja",
    titleTamil: "தை மாத அமாவாசை & அபிராமிப்பட்டர் தினம் விசேட தீப பூஜை",
    category: "viratham",
    date: "06.02.2027",
    tamilMonth: "தை அமாவாசை",
    time: "மாலை 05:30 PM",
    description:
      "Special Thai Amavasai Pitru Tharpanam, followed by Abhirami Bhattar Deepa Pooja chanting the sacred 100 hymns of Abhirami Andhadhi.",
    descriptionTamil:
      "தை அமாவாசை புண்ணிய தினத்தில் அம்பாளுக்கு சஹஸ்ரநாம அர்ச்சனையும், அபிராமி அந்தாதி பதிகங்கள் முழங்க 108 திருவிளக்கு தீப பூஜையும் சிறப்பாக நடைபெறும்.",
    location: "Main Sannithi & Vasanthamandapam",
    locationTamil: "பிரதான சந்நிதி & வசந்தமண்டபம்",
    status: "upcoming",
  },
  {
    id: "sivarathri-2027",
    title: "Maha Sivarathri All-Night Divine Worship (4 Kala Poojas)",
    titleTamil: "மகா சிவராத்திரி விரத பெருவிழா (4 ஜாம மகா அபிஷேகம்)",
    category: "viratham",
    date: "06.03.2027",
    tamilMonth: "மாசி மாதம்",
    time: "இரவு 06:00 PM – அதிகாலை 06:00 AM",
    description:
      "Sacred Maha Sivarathri all-night vigil with 4 Kala Maha Abhishekam, Bilva leaf archana, and non-stop devotional chanting.",
    descriptionTamil:
      "இரவு முழுவதும் நான்கு ஜாமங்களிலும் முறையே பால், தயிர், நெய், தேன் மற்றும் திரவிய அபிஷேகங்கள், வில்வ அர்ச்சனை, பக்தி பஜனைகளுடன் விடிய விடிய நடைபெறும்.",
    location: "Devasthanam Sannithi",
    locationTamil: "தேவஸ்தான சந்நிதி",
    status: "upcoming",
  },
  {
    id: "masi-kodiyetram-2027",
    title: "Masi Maga Mahotsavam - Day 1 Kodiyetram (Flag Hoisting)",
    titleTamil: "மாசி மக மகோற்சவ பெருவிழா 2027 - 1ஆம் திருவிழா (கொடியேற்றம்)",
    category: "mahotsavam",
    date: "12.02.2027",
    tamilMonth: "மாசி மகம்",
    time: "காலை 11:05 AM",
    description:
      "Annual Masi Magam Flag Hoisting ceremony marking the commencement of the grand 12-day temple festival.",
    descriptionTamil:
      "அருள்மிகு ஸ்ரீ மீனாட்சி அம்பாள் தேவஸ்தான வருடாந்த மாசி மக மகோற்சவ பெருவிழா கொடியேற்றத்துடன் இனிதே ஆரம்பமாகும்.",
    location: "Devasthanam Kodimaram",
    locationTamil: "தேவஸ்தான கொடிமரம், சங்கத்தானை",
    isMegaEvent: true,
    status: "upcoming",
  },
  {
    id: "masi-vettai-2027",
    title: "Masi Mahotsavam - Day 7 Vettai Thiruvizha (Hunting Procession)",
    titleTamil: "மாசி மகோற்சவம் - 7ஆம் திருவிழா (வேட்டைத் திருவிழா)",
    category: "mahotsavam",
    date: "18.02.2027",
    tamilMonth: "மாசி மாதம்",
    time: "மாலை 06:00 PM",
    description:
      "Divine theatrical hunting festival procession depicting the triumph of righteous divinity.",
    descriptionTamil:
      "அம்பாள் அசுர குணங்களை வேட்டையாடி தர்மத்தை நிலைநாட்டும் பாவனையுடன் குதிரை வாகனத்தில் எழுந்தருளி வீதியுலா வருதல்.",
    location: "Temple Outer Street",
    locationTamil: "வெளிவீதி & சங்கத்தானை சந்தி",
    status: "upcoming",
  },
  {
    id: "sapparam-2027",
    title: "Masi Mahotsavam - Day 8 Sapparam Floral Chariot Procession",
    titleTamil: "மாசி மகோற்சவம் - 8ஆம் திருவிழா (சப்பரத் திருவிழா மலர் பவனி)",
    category: "mahotsavam",
    date: "19.02.2027",
    tamilMonth: "மாசி மாதம்",
    time: "இரவு 07:00 PM",
    description:
      "Grand night procession of Sri Meenatchi Amman on the brilliantly illuminated floral Sapparam.",
    descriptionTamil:
      "அம்பாள் மின்விளக்குகளாலும் பலவண்ண மலர்களாலும் அலங்கரிக்கப்பட்ட பிரம்மாண்ட சப்பரத்தில் எழுந்தருளி வீதியுலா காட்சி தருதல்.",
    location: "Temple Outer Street Procession",
    locationTamil: "தேவஸ்தான வெளிவீதி உலா",
    isMegaEvent: true,
    status: "upcoming",
  },
  {
    id: "ther-2027",
    title: "Masi Mahotsavam - Day 9 Grand Ther Chariot Festival (Rathotsavam)",
    titleTamil: "மாசி மகோற்சவம் - 9ஆம் திருவிழா (தேர்த்திருவிழா / இரதோற்சவம்)",
    category: "mahotsavam",
    date: "20.02.2027",
    tamilMonth: "மாசி மாதம்",
    time: "காலை 08:30 AM",
    description:
      "The magnificent Chariot Festival drawing thousands of devotees pulling the sacred Nava Kalasa sculpted Rath of Sri Meenatchi Amman.",
    descriptionTamil:
      "பல்லாயிரக்கணக்கான பக்தர்களின் 'அம்மா தாயே' பக்திப் பரவச கோஷங்களுடன் புதிய நவகலச சிற்பத் தேரில் அம்பாள் ஆரோகணித்து வீதியுலா வரும் மகா இரதோற்சவம்.",
    location: "Chariot Street",
    locationTamil: "தேர் வீதி, சங்கத்தானை",
    isMegaEvent: true,
    status: "upcoming",
  },
  {
    id: "theertham-2027",
    title: "Masi Mahotsavam - Day 10 Theertha Thiruvizha (Holy Bath)",
    titleTamil: "மாசி மகோற்சவம் - 10ஆம் திருவிழா (தீர்த்தத் திருவிழா)",
    category: "mahotsavam",
    date: "21.02.2027",
    tamilMonth: "மாசி மகம்",
    time: "காலை 10:00 AM",
    description:
      "Sacred Holy Bath (Theertham) ceremony with divine procession of Goddess Sri Meenatchi Amman to the sacred temple tank.",
    descriptionTamil:
      "அம்பாள் சந்நிதான தீர்த்தக் கேணியில் தீர்த்தோற்சவம் பக்திபூர்வமாக நடைபெறும். பக்தர்கள் தீர்த்தமாடி அருள் பெறுவர்.",
    location: "Temple Theertha Keni",
    locationTamil: "கோவில் தீர்த்தக் கேணி",
    isMegaEvent: true,
    status: "upcoming",
  },
  {
    id: "poongavanam-2027",
    title: "Masi Mahotsavam - Days 11 & 12 (Poongavanam & Vairavar Shanthi)",
    titleTamil: "மாசி மகோற்சவம் - 11 & 12ஆம் திருவிழா (பூங்காவனம் & வைரவர் சாந்தி)",
    category: "mahotsavam",
    date: "22.02.2027 - 23.02.2027",
    tamilMonth: "மாசி மாதம்",
    time: "மாலை 06:30 PM",
    description:
      "Aesthetic flower garden Utsavam and the concluding Vairavar Shanthi rituals marking peaceful completion of Mahotsavam.",
    descriptionTamil:
      "அம்பாளின் வசந்தமண்டப பூங்காவன காட்சி, அதனைத் தொடர்ந்து உற்சவ நிறைவை முன்னிட்டு அருள்மிகு வயிரவர் பெருமானுக்கு சாந்தி பூஜை மற்றும் பிராயச்சித்த அபிஷேகம்.",
    location: "Devasthanam Mandapam",
    locationTamil: "வசந்த மண்டபம் & வயிரவர் சந்நிதி",
    status: "upcoming",
  },
  {
    id: "panguni-uthiram-2027",
    title: "Panguni Thingal & Panguni Uthiram Divine Kalyana Utsavam",
    titleTamil: "பங்குனித் திங்கள் & பங்குனி உத்தரம் (அம்பாள் திருக்கல்யாண உற்சவம்)",
    category: "viratham",
    date: "22.03.2027 - 05.04.2027",
    tamilMonth: "பங்குனி மாதம்",
    time: "காலை 09:00 AM & மாலை 06:00 PM",
    description:
      "5 Auspicious Panguni Mondays fasting poojas culminating in the grand Panguni Uthiram Divine Kalyanam ceremony.",
    descriptionTamil:
      "பங்குனி மாதத்தின் 5 திங்கட்கிழமைகளிலும் விசேட விரத அபிஷேகங்களும், பங்குனி உத்திர நன்னாளில் அம்பாளுக்கு மங்கல திருக்கல்யாண உற்சவமும் கோலாகலமாக நடைபெறும்.",
    location: "Kalyana Mandapam",
    locationTamil: "தேவஸ்தான கல்யாண மண்டபம்",
    status: "upcoming",
  },
  {
    id: "chithirai-newyear-2027",
    title: "Chithirai Tamil New Year Vishu Punyakaalam Abhishekam",
    titleTamil: "சித்திரை வருடப்பிறப்பு புண்ணியகால மகா அபிஷேகம்",
    category: "special",
    date: "14.04.2027",
    tamilMonth: "சித்திரை 1",
    time: "காலை 07:30 AM",
    description:
      "Tamil New Year commencement with Maruthu Neer Abhishekam, Panchangam reading, and divine blessings for prosperity.",
    descriptionTamil:
      "விசு புண்ணிய காலத்தில் மருத்து நீர் வைத்து மகா அபிஷேகம், புதுவருட பஞ்சாங்கம் வாசித்தல் மற்றும் கைவிசேஷம் வழங்குதல் இனிதே நடைபெறும்.",
    location: "Devasthanam Sannithi",
    locationTamil: "பிரதான சந்நிதி",
    status: "upcoming",
  },
  {
    id: "aadi-pooram-2027",
    title: "Aadi Pooram Ruthu Shanthi & Valakaappu Utsavam",
    titleTamil: "ஆடிப்பூர ருது சாந்தி விழா & வளைகாப்பு உற்சவம் (பகல் & இரவு)",
    category: "special",
    date: "06.08.2027",
    tamilMonth: "ஆடிப் பூரம்",
    time: "பகல் 10:30 AM & இரவு 07:00 PM",
    description:
      "Goddess Meenatchi Amman divine pregnancy and bangle blessing ceremony (Valakaappu) followed by golden procession.",
    descriptionTamil:
      "அம்பாளுக்கு ஆயிரக்கணக்கான கண்ணாடி வளையல்களால் வளைகாப்பு அலங்காரம் செய்யப்பட்டு, பகல் மற்றும் இரவு விசேட ருது சாந்தி பூஜைகள் மங்களகரமாக நடைபெறும்.",
    location: "Main Sannithi & Outer Street",
    locationTamil: "அம்பாள் சந்நிதி & வீதியுலா",
    status: "upcoming",
  },
  {
    id: "navarathri-2027",
    title: "Navarathri Festival (10 Days) & Vijayadasami Manambu",
    titleTamil: "நவராத்திரி பெருவிழா (10 நாட்கள்) & விஜயதசமி மானம்பு உற்சவம்",
    category: "viratham",
    date: "01.10.2027 - 10.10.2027",
    tamilMonth: "புரட்டாதி மாதம்",
    time: "மாலை 06:00 PM",
    description:
      "10-day divine worship of Durga, Lakshmi, and Saraswathi with Kolu decoration, music performances, and Vijayadasami archery ritual.",
    descriptionTamil:
      "துர்க்கை, இலக்குமி, சரஸ்வதி மூன்று சக்திகளின் 10 நாள் ஆராதனை, வண்ணமயமான நவராத்திரி கொலு, இசை ஆராதனைகள் மற்றும் விஜயதசமி அம்பு போடும் மானம்பு உற்சவம்.",
    location: "Vasanthamandapam",
    locationTamil: "வசந்தமண்டபம் & ஆலய வெளிவீதி",
    status: "upcoming",
  },
  {
    id: "kandha-sashti-2027",
    title: "Kandha Sashti Fasting & Grand Soorasamharam (7 Days)",
    titleTamil: "கந்தசஷ்டி விரத பெருவிழா & வீர சூரன் போர் (7 நாட்கள்)",
    category: "viratham",
    date: "05.11.2027 - 11.11.2027",
    tamilMonth: "ஐப்பசி மாதம்",
    time: "மாலை 05:00 PM",
    description:
      "7 days of rigorous fasting in honour of Lord Murugan and Goddess Sakthi, culminating in the heroic Soorasamharam drama and Thirukalyanam.",
    descriptionTamil:
      "அம்பாளிடம் வேல் பெற்று சூரபத்மனை வதம் செய்யும் சூரசம்ஹார திருவிளையாடலும், மறுநாள் வள்ளி தேவசேனா சமேத முருகப்பெருமான் திருக்கல்யாணமும் நடைபெறும்.",
    location: "Outer Street Procession Ground",
    locationTamil: "வெளிவீதி போர் மைதானம்",
    status: "upcoming",
  },
  {
    id: "karthikai-2027",
    title: "Karthikai Vilakkeedu Deepam Festival 2027",
    titleTamil: "கார்த்திகை விளக்கீடு திருவிழா 2027 (தீபப் பெருவிழா)",
    category: "special",
    date: "24.11.2027",
    tamilMonth: "கார்த்திகை தீபம்",
    time: "மாலை 06:00 PM",
    description:
      "Sacred Festival of Divine Lights illuminating the entire Raja Gopuram and temple premises with thousands of earthen oil lamps.",
    descriptionTamil:
      "அம்பாள் சந்நிதியிலும் இராஜகோபுரத்திலும் பல்லாயிரக்கணக்கான மண் அகல் விளக்குகள் மற்றும் சொக்கப்பனை ஏற்றி கார்த்திகை தீப உற்சவம் நடைபெறும்.",
    location: "Devasthanam Gopuram & Sannithi",
    locationTamil: "தேவஸ்தான இராஜகோபுரம் & சந்நிதி",
    status: "upcoming",
  },
];

export interface DefaultAnnouncement {
  id: string;
  title: string;
  titleTamil: string;
  titleEnglish: string;
  content: string;
  contentTamil: string;
  date: string;
  priority: "normal" | "urgent";
  category: string;
  validUntil: string;
}

export const DEFAULT_ANNOUNCEMENTS: DefaultAnnouncement[] = [
  {
    id: "1",
    title: "Masi Maga Mahotsava Peruvizha - 2027",
    titleEnglish: "Masi Maga Mahotsava Peruvizha - 2027",
    titleTamil: "மாசி மக மகோற்சவ பெருவிழா - 2027",
    content:
      "அருள்மிகு ஸ்ரீ மீனாட்சி அம்பாள் தேவஸ்தான வருடாந்த மாசி மக மகோற்சவ பெருவிழா 12.02.2027 அன்று கொடியேற்றத்துடன் ஆரம்பமாகும். அனைத்து பக்தர்களும் வருகை தந்து அம்பாளின் திருவருளைப் பெறுங்கள்.",
    contentTamil:
      "அருள்மிகு ஸ்ரீ மீனாட்சி அம்பாள் தேவஸ்தான வருடாந்த மாசி மக மகோற்சவ பெருவிழா 12.02.2027 அன்று கொடியேற்றத்துடன் ஆரம்பமாகும். அனைத்து பக்தர்களும் வருகை தந்து அம்பாளின் திருவருளைப் பெறுங்கள்.",
    date: "06.07.2026",
    priority: "urgent",
    category: "festival",
    validUntil: "28.02.2027",
  },
  {
    id: "2",
    title: "Karthikai Vilakkeedu Special Worship",
    titleEnglish: "Karthikai Vilakkeedu Special Worship",
    titleTamil: "கார்த்திகை விளக்கீடு - 2026",
    content:
      "ஈழவாரியம்பதியுறை ஸ்ரீ மீனாட்சி அம்பாள் சந்நிதியில் கார்த்திகை விளக்கீடு திருநாள் பக்திபூர்வமாக நடைபெற்றது. புகைப்படங்கள் எமது உத்தியோகபூர்வ முகநூல் (Facebook) பக்கத்தில் பகிரப்பட்டுள்ளன.",
    contentTamil:
      "ஈழவாரியம்பதியுறை ஸ்ரீ மீனாட்சி அம்பாள் சந்நிதியில் கார்த்திகை விளக்கீடு திருநாள் பக்திபூர்வமாக நடைபெற்றது. புகைப்படங்கள் எமது உத்தியோகபூர்வ முகநூல் (Facebook) பக்கத்தில் பகிரப்பட்டுள்ளன.",
    date: "25.11.2026",
    priority: "urgent",
    category: "festival",
    validUntil: "31.12.2026",
  },
  {
    id: "3",
    title: "Friday Special Pooja",
    titleEnglish: "Friday Special Pooja",
    titleTamil: "வெள்ளிக்கிழமை சிறப்பு பூசை",
    content:
      "ஒவ்வொரு வெள்ளிக்கிழமையும் மாலை சிறப்பு பூசை மற்றும் அபிஷேகம் நடைபெறும். பக்தர்கள் கலந்து கொண்டு அம்பாளின் அருள் பெறலாம்.",
    contentTamil:
      "ஒவ்வொரு வெள்ளிக்கிழமையும் மாலை சிறப்பு பூசை மற்றும் அபிஷேகம் நடைபெறும். பக்தர்கள் கலந்து கொண்டு அம்பாளின் அருள் பெறலாம்.",
    date: "01.01.2026",
    priority: "normal",
    category: "pooja",
    validUntil: "31.12.2027",
  },
  {
    id: "4",
    title: "Annadhanam & Special Rituals",
    titleEnglish: "Annadhanam & Special Rituals",
    titleTamil: "அன்னதானம் & சிறப்பு வழிபாடுகள்",
    content:
      "அம்பாள் சந்நிதியில் அன்னதானம் மற்றும் விசேட அர்ச்சனைகள் செய்ய விரும்பும் பக்தர்கள் நிர்வாகத்தை srimeenadchiamman1970@gmail.com ஊடாக தொடர்பு கொள்ளலாம்.",
    contentTamil:
      "அம்பாள் சந்நிதியில் அன்னதானம் மற்றும் விசேட அர்ச்சனைகள் செய்ய விரும்பும் பக்தர்கள் நிர்வாகத்தை srimeenadchiamman1970@gmail.com ஊடாக தொடர்பு கொள்ளலாம்.",
    date: "10.02.2026",
    priority: "normal",
    category: "general",
    validUntil: "31.12.2027",
  },
  {
    id: "5",
    title: "Special Abhishekam Booking",
    titleEnglish: "Special Abhishekam Booking",
    titleTamil: "சிறப்பு அபிஷேகம் முன்பதிவு",
    content:
      "மஹோற்சவ காலத்தில் சிறப்பு அபிஷேகம் செய்ய விரும்பும் பக்தர்கள் முன்பதிவு செய்யலாம். தொலைபேசி: +94 21 222 2222",
    contentTamil:
      "மஹோற்சவ காலத்தில் சிறப்பு அபிஷேகம் செய்ய விரும்பும் பக்தர்கள் முன்பதிவு செய்யலாம். தொலைபேசி: +94 21 222 2222",
    date: "05.02.2026",
    priority: "normal",
    category: "pooja",
    validUntil: "19.02.2026",
  },
];

export const DEFAULT_POOJA_TIMINGS = [
  {
    name: "Morning Pooja",
    nameTamil: "காலை பூஜை",
    time: "7:30 AM – 8:30 AM",
    description: "Morning Abhishekam, floral alankaram, and morning rituals",
    descriptionTamil: "விடியற்காலை அபிஷேகம், மலர் அலங்காரம், காலை சந்தி பூசை மற்றும் தீபாராதனை",
    day: "daily",
    active: true,
  },
  {
    name: "Noon Pooja",
    nameTamil: "மதிய பூஜை",
    time: "11:00 AM – 12:00 PM",
    description: "Midday Pooja, sacred Naivedyam offerings, and Maha Deeparadhana",
    descriptionTamil: "உச்சிகால பூசை, நிவேதன நைவேத்தியம் மற்றும் மகாதீபாராதனை",
    day: "daily",
    active: true,
  },
  {
    name: "Evening Pooja",
    nameTamil: "மாலை பூஜை",
    time: "5:00 PM – 6:00 PM",
    description: "Evening Sayaratchai Pooja, Deeparadhana, and closing rituals",
    descriptionTamil: "சாயரட்சை பூசை, தீபாராதனை, பக்தி பஜனை மற்றும் இரவு அர்த்தஜாம வழிபாடு",
    day: "daily",
    active: true,
  },
];

export const DEFAULT_LIVESTREAMS = [
  {
    title: "Facebook Official Live",
    titleTamil: "முகநூல் நேரடி ஒளிபரப்பு (Facebook Live)",
    platform: "facebook",
    url: "https://web.facebook.com/srimeenadchiamman1970/live_videos",
    status: "active",
    description:
      "Official Facebook Live stream of Sri Meenatchi Amman Devasthanam Sangathanai",
  },
  {
    title: "YouTube Official Channel",
    titleTamil: "யூடியூப் நேரடி ஒளிபரப்பு (YouTube Live)",
    platform: "youtube",
    url: "https://www.youtube.com/@ammanmeenakshi-svk",
    status: "active",
    description:
      "Official YouTube channel (@ammanmeenakshi-svk) for HD temple festival & pooja broadcasts",
  },
];

export const DEFAULT_GALLERY_IMAGES = [
  {
    path: "/temple-images/temple-1.jpeg",
    fileName: "temple-1.jpeg",
    caption: "Sri Meenatchi Amman Raja Gopuram",
    captionTamil: "ஸ்ரீ மீனாட்சி அம்மன் இராஜகோபுரம்",
    category: "temple",
  },
  {
    path: "/temple-images/temple-2.jpeg",
    fileName: "temple-2.jpeg",
    caption: "Evening Deeparadhana & Temple Illumination",
    captionTamil: "மாலை தீபாராதனை & ஆலய ஒளி அலங்காரம்",
    category: "pooja",
  },
  {
    path: "/temple-images/temple-3.jpeg",
    fileName: "temple-3.jpeg",
    caption: "Devasthanam Mandapam & Pillars",
    captionTamil: "தேவஸ்தான மண்டபம் & சிற்பத் தூண்கள்",
    category: "temple",
  },
  {
    path: "/temple-images/temple-4.jpeg",
    fileName: "temple-4.jpeg",
    caption: "Festival Chariot & Procession View",
    captionTamil: "திருவிழா தேர் & வீதியுலா காட்சி",
    category: "festival",
  },
  {
    path: "/temple-images/temple-5.jpeg",
    fileName: "temple-5.jpeg",
    caption: "Sacred Temple Premises & Sanctum",
    captionTamil: "புனித ஆலய வளாகம் & சந்நிதி",
    category: "temple",
  },
];

export const DEFAULT_POSTERS = [
  {
    path: "/temple-images/temple-hero-banner.jpg",
    fileName: "temple-hero-banner.jpg",
    title: "Home Hero Banner - Sri Meenatchi Amman Temple",
    category: "temple",
  },
  {
    path: "/temple-images/temple-hero-amman.jpg",
    fileName: "temple-hero-amman.jpg",
    title: "Sri Meenatchi Amman Sacred Portrait",
    category: "temple",
  },
  {
    path: "/temple-images/book-cover-2016.jpg",
    fileName: "book-cover-2016.jpg",
    title: "புதிய நவகலச சிற்பத்தேர் வெள்ளோட்ட விழா சிறப்பு மலர் (2016)",
    category: "festival",
  },
  {
    path: "/temple-images/temple-logo.jpg",
    fileName: "temple-logo.jpg",
    title: "Sri Meenatchi Amman Devasthanam Official Logo",
    category: "general",
  },
];
