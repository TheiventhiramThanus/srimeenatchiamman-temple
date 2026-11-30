# அருள்மிகு ஸ்ரீ மீனாட்சி அம்பாள் தேவஸ்தானம்
### Sri Meenatchi Amman Devasthanam — Chavakachcheri, Jaffna, Sri Lanka 🛕

> **ஈழவாரியம்பதியுறை அருள்மிகு ஸ்ரீ மீனாட்சி அம்பாள் தேவஸ்தானம், சங்கத்தானை, சாவகச்சேரி, யாழ்ப்பாணம், இலங்கை.**  
> Official bilingual (Tamil / English) temple website & full-featured administrative CMS dashboard.

---

## 🌟 திட்டத்தின் சிறப்பம்சங்கள் (Key Features)

### 🛕 பொது இணையத்தளம் (Public Website)
- **முகப்பு பக்கம் (Home)**: நேரலை அறிவிப்பு பட்டை (Marquee), அடுத்த உற்சவ கவுண்டவுன் (Live Countdown Timer), நித்திய பூஜை நேரங்கள், விரைவு இணைப்புகள்.
- **ஆலய வரலாறு (About)**: ஈழவாரியம்பதி தேவஸ்தான வரலாறு, விசேட சிறப்புகள்.
- **திருவிழாக்கள் (Festivals)**: மாசி மக மகோற்சவம் உள்ளிட்ட 16+ உற்சவ நிகழ்வுகள் மற்றும் திகதிகள்.
- **பூஜை நேரங்கள் (Pooja Timings)**: காலை, மதிய, மாலை நித்திய பூஜை விபரங்கள் மற்றும் சிறப்பு அர்ச்சனைகள்.
- **உபயகாரர்கள் விபரம் (Ubayam)**: மாநோன்பு உற்சவ உபய விபரங்கள் மற்றும் உபயகாரர்கள் பட்டியல்.
- **சிறப்பு மலர் (Souvenir 2016)**: புதிய நவகலச சிற்பத்தேர் வெள்ளோட்ட விழா சிறப்பு மலர் (84 பக்கங்கள்) ஊடாடும் வாசகர் (Interactive Flip Reader with Zoom, Fullscreen, Thumbnails, Page Slider).
- **நேரடி ஒளிபரப்பு (Live Streaming Hub)**: உத்தியோகபூர்வ YouTube & Facebook Live ஒருங்கிணைப்பு.
- **படத்தொகுப்பு (Photo Gallery)**: ஆலயத் திருவிழாக்கள், அம்பாள் திருவுருவம் மற்றும் சிற்பத்தேர் புகைப்படங்கள்.
- **அறிவிப்புகள் (Announcements)**: ஆலய நிர்வாகத்தின் உத்தியோகபூர்வ பொது அறிவிப்புகள்.
- **தொடர்பு (Contact)**: கூகுள் வரைபடம் (Google Maps), நிர்வாக சபை தொடர்புகள், முகவரி.

### 🛡️ நிர்வாக மையம் (Admin Dashboard & CMS)
- **பாதுகாப்பான உள்நுழைவு**: Firebase Authentication + Local Admin Session fallback.
- **நிகழ்வு நிர்வாகம் (Events CRUD)**: திருவிழாக்கள் சேர்த்தல், திருத்துதல், நீக்குதல்.
- **அறிவிப்புகள் நிர்வாகம் (Announcements CRUD)**: அவசர மற்றும் முக்கிய அறிவிப்புகள் வெளியிடுதல்.
- **சுவரொட்டி நிர்வாகம் (Posters CRUD)**: திருவிழா சுவரொட்டிகள் பதிவேற்றம்.
- **படத்தொகுப்பு நிர்வாகம் (Gallery CRUD)**: ஆலய புகைப்படங்கள் மேலாண்மை.
- **நேரலை நிர்வாகம் (Live Stream Settings)**: YouTube / Facebook Live URLs எளிதாக மாற்றும் வசதி.
- **பூஜை நேர நிர்வாகம் (Pooja Timings CRUD)**: பூஜை நேரங்கள் மாற்றியமைத்தல்.
- **முகப்பு உரை நிர்வாகம் (Site Settings CMS)**: முகப்பு தலைப்புகள், தொலைபேசி எண்கள், மின்னஞ்சல், கவுண்டவுன் திகதி போன்ற அனைத்தையும் Dashboard-ல் இருந்தே நேரடியாக மாற்றலாம்.
- **தரவுத்தள ஒத்திசைவு (One-Click Sync)**: அனைத்து ஆலய தரவுகளையும் Firestore தரவுத்தளத்தில் எளிதாக சேமிக்க ஒற்றை கிளிக்கில் வசதி.

---

## 🚀 தொழில்நுட்பக் கட்டமைப்பு (Tech Stack)

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: TailwindCSS, Lucide Icons, Motion (Framer Motion)
- **Backend & Database**: Google Firebase Firestore (NoSQL Cloud Database)
- **Authentication**: Firebase Auth (Admin Security)
- **SEO & Performance**: 
  - Rich JSON-LD Structured Data (`HinduTemple` Schema)
  - Open Graph & Twitter Cards for WhatsApp/Facebook sharing
  - Sri Lanka / Jaffna Geo-tagging
  - Sub-second Vite bundle loading with smooth transition effects

---

## 🛠️ நிறுவல் முறை (Installation & Setup)

```bash
# களஞ்சியத்தை குளோன் செய்க (Clone Repository)
git clone https://github.com/TheiventhiramThanus/srimeenatchiamman-temple.git
cd srimeenatchiamman-temple

# தொகுப்புகளை நிறுவுக (Install dependencies)
pnpm install

# உருவாக்கல் சேவையகத்தை இயக்குக (Run dev server)
pnpm run dev
```

உள்ளூர் சேவையகம் `http://localhost:5173/` அல்லது `http://localhost:5174/` இல் இயங்கும்.

### 📦 தயாரிப்பு உருவாக்கம் (Production Build)

```bash
pnpm run build
```

---

## 🏛️ நிர்வாக அணுகல் (Admin Credentials)

- **URL**: `/admin`
- **Username**: `srimeenadchiamman`
- **Password**: `srimeenadchiamman`

---

## 📜 உரிமம் & காப்புரிமை (License)

© 2026 அருள்மிகு ஸ்ரீ மீனாட்சி அம்பாள் தேவஸ்தானம், சங்கத்தானை, சாவகச்சேரி, யாழ்ப்பாணம். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.  
பதிவு இல: **HA/05/JA/648**
