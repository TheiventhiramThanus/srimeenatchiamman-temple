export interface SiteSettings {
  // Top Marquee Bar
  marqueeText: string;

  // Header Contact
  phone1: string;
  phone2: string;
  phone3: string;
  email: string;
  regNumber: string;

  // Hero Section Left
  topPillTamil: string;
  topPillReg: string;
  subLocationTamil: string;
  mainTitleTamil: string;
  englishTitle: string;
  descriptionTamil: string;

  // Hero Section Next Festival Countdown Card
  nextFestivalTag: string;
  nextFestivalTitle: string;
  nextFestivalSubtitle: string;
  countdownTargetDate: string; // e.g. "2027-02-12T00:00:00"

  // Quick Pooja timings preview inside card
  cardMorningPooja: string;
  cardNoonPooja: string;
  cardEveningPooja: string;
  cardHelpline: string;
}

export const DEFAULT_SITE_SETTINGS: SiteSettings = {
  marqueeText:
    "மாசி மக மகோற்சவ பெருவிழா - 2027: 12.02.2027 அன்று கொடியேற்றத்துடன் ஆரம்பமாகும் | ஈழவாரியம்பதியுறை அருள்மிகு ஸ்ரீ மீனாட்சி அம்பாள் தேவஸ்தானம், சங்கத்தானை, சாவகச்சேரி",
  phone1: "077 328 8229",
  phone2: "077 220 0646",
  phone3: "076 642 3456",
  email: "srimeenadchiamman1970@gmail.com",
  regNumber: "HA/05/JA/648",

  topPillTamil: "ஓம் விராட்விஷ்வபிரமனே நமஹ",
  topPillReg: "பதிவு இல: HA/05/JA/648",
  subLocationTamil: "சாவகச்சேரி சங்கத்தானை ஈழவாரியம்பதியுறை",
  mainTitleTamil: "அருள்மிகு ஸ்ரீ மீனாட்சி அம்பாள் தேவஸ்தானம்",
  englishTitle:
    "Arulmigu Sri Meenatchi Amman Devasthanam • Chavakachcheri, Sangatthanai",
  descriptionTamil:
    "தெட்சிணாமூர்த்தி அருளால் மனம் போற்றப்படும் புனிதத் திருத்தலம். இந்து சமுத்திரத்தின் மத்தியில் சைவ சமய ஒளி வீசும், தமிழ் மொழி, பண்பாடு மற்றும் பாரம்பரியம் செழித்து விளங்கும் திருத்தலம்.",

  nextFestivalTag: "அடுத்த பெருவிழா (NEXT FESTIVAL)",
  nextFestivalTitle: "மாசி மக மகோற்சவ பெருவிழா 2027",
  nextFestivalSubtitle: "கொடியேற்றம்: 12.02.2027 • Kodiyetram Ceremony",
  countdownTargetDate: "2027-02-12T00:00:00",

  cardMorningPooja: "7:30 AM – 8:30 AM",
  cardNoonPooja: "11:00 AM – 12:00 PM",
  cardEveningPooja: "5:00 PM – 6:00 PM",
  cardHelpline: "077 328 8229",
};
