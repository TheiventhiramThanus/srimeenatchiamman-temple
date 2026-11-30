import { motion } from "motion/react";
import { useState } from "react";
import { 
  Users, 
  Calendar, 
  Search, 
  Phone, 
  Sparkles, 
  Award, 
  FileText, 
  HeartHandshake,
  CheckCircle2
} from "lucide-react";

export function UbayamPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeTab, setActiveTab] = useState<"all" | "mahotsavam" | "monthly" | "festivals" | "navarathri" | "gowri" | "kanthasasti" | "thiruvasagam" | "kootu" | "fees">("all");

  const mahotsavamSponsors = [
    { day: "1ஆம் திருவிழா (கொடியேற்றம்)", event: "கொடியேற்றம்", sponsor: "இத்தியடி வீரசக்தி விநாயகர் – ஆலய பொதுமக்கள்" },
    { day: "2ஆம் திருவிழா", event: "இரண்டாம் நாள் திருவிழா", sponsor: "சி. வல்லிபுரம் குடும்பம்" },
    { day: "3ஆம் திருவிழா", event: "மூன்றாம் நாள் திருவிழா", sponsor: "திரு. ச. கோணேஸ்வரன் குடும்பம், திரு. ச. கைலைநேசன் குடும்பம்" },
    { day: "4ஆம் திருவிழா", event: "நான்காம் நாள் திருவிழா", sponsor: "த. நடராசா குடும்பம், திரு. ம. நாகராசா குடும்பம், சி. மயில்வாகனம் குடும்பம்" },
    { day: "5ஆம் திருவிழா", event: "ஐந்தாம் நாள் திருவிழா", sponsor: "திரு. நா. த. பூபாலசிங்கம் குடும்பம்" },
    { day: "6ஆம் திருவிழா", event: "ஆறாம் நாள் திருவிழா", sponsor: "ஆர். எம். குழந்தைவேலு குடும்பம்" },
    { day: "7ஆம் திருவிழா (வேட்டைத் திருவிழா)", event: "வேட்டைத் திருவிழா", sponsor: "சி. நாகமணி குடும்பம்" },
    { day: "8ஆம் திருவிழா (சப்பரத் திருவிழா)", event: "சப்பரத் திருவிழா", sponsor: "த. செல்லத்துரை குடும்பம், வ. பாலசுந்தரம் குடும்பம், திரு. கி. வயிரவநாதன் குடும்பம்" },
    { day: "9ஆம் திருவிழா (தேர்த்திருவிழா)", event: "தேர்த்திருவிழா (இரதோற்சவம்)", sponsor: "சி. கந்தையா குடும்பம்" },
    { day: "10ஆம் திருவிழா (தீர்த்தத் திருவிழா)", event: "தீர்த்தத் திருவிழா", sponsor: "சி. கதிர்காமு குடும்பம்" },
    { day: "11ஆம் திருவிழா (பூங்காவனம்)", event: "பூங்காவனம்", sponsor: "திரு. இ. குலசேகரம் குடும்பம், திரு. அ. சி. முருகேசு குடும்பம்" },
    { day: "12ஆம் திருவிழா (வைரவர் சாந்தி)", event: "வைரவர் சாந்தி", sponsor: "பொ. கனகரத்தினம் குடும்பம்" },
  ];

  const monthlyPoojas = [
    { month: "தை", morning: "திரு. இளையதம்பி அருள்நேசன்", noon: "திரு. செல்லையா இந்திரன்", evening: "ஜெயந்தசிங்கம் பவானிநேசம்" },
    { month: "மாசி", morning: "திரு. பொன்னுச்சுவாமி உருத்திரன்", noon: "திரு. இளையதம்பி சின்னத்தம்பி", evening: "சின்னத்துரை சரவணமுத்து" },
    { month: "பங்குனி", morning: "திரு. சின்னத்துரை ஸ்ரீதரன்", noon: "சிவஸ்ரீ குமாரசாமி ஸ்ரீகாந்தக் குருக்கள்", evening: "சுப்பிரமணியம் கந்தசாமி" },
    { month: "சித்திரை", morning: "திரு. இளையதம்பி அருள்நேசன்", noon: "நாகலிங்கம் தர்மலிங்கம்", evening: "திரு. பத்மநாதன் முகுந்தன்" },
    { month: "வைகாசி", morning: "திருமதி பொ. ஜெயசிறி", noon: "திருமதி யோகரட்ணம் புஷ்பராணி", evening: "திருமதி ஞானசேகரம் சொர்ணம்மா" },
    { month: "ஆனி", morning: "திரு. இளையதம்பி அருள்நேசன்", noon: "திருமதி சோமஸ்கந்தன் இரத்தினபூபதி", evening: "திரு. செல்லத்தம்பி செல்லமுருகானந்தம்" },
    { month: "ஆடி", morning: "திருமதி பொ. ஜெயசிறி", noon: "திரு. கதிர்காமு சத்தியசீலன்", evening: "திரு. செ. துரைசிங்கம், திரு. செ. புவிபாலசிங்கம்" },
    { month: "ஆவணி", morning: "திரு. சுப்பிரமணியம் பிரேமராஜன்", noon: "திருமதி தபாரூபன் தனுசியா", evening: "திரு. பொ. கனகசேகரம்" },
    { month: "புரட்டாதி", morning: "திருமதி பொ. ஜெயசிறி", noon: "கதிர்காமு உமாமகேஸ்வரன்", evening: "திரு. பொன்னம்பலம் கதிர்காமலிங்கம்" },
    { month: "ஐப்பசி", morning: "திரு. இளையதம்பி அருள்நேசன்", noon: "திரு. மகேஸ்வரன் வசீகரன்", evening: "திரு. வாரித்தம்பி முத்துக்கிருஷ்ணன்" },
    { month: "கார்த்திகை", morning: "பொன்னுச்சுவாமி கருணாநிதி", noon: "திரு. செல்வரட்ணம் மனோகரி", evening: "சின்னத்தம்பி கோபாலப்பிள்ளை" },
    { month: "மார்கழி", morning: "திரு. பொன்னுச்சுவாமி உருத்திரன்", noon: "கிருஷ்ணபிள்ளை ஜெயபாலசுந்தரம்", evening: "திரு. குமாரசாமி தர்மலிங்கம்" },
  ];

  const panguniThingal = [
    { week: "1வது திங்கள்", morning: "செ. சபாரத்தினம் குடும்பம்", noon: "திரு. ந. முரளிதரன் குடும்பம்", evening: "திரு. இ. தெய்வேந்திரம் குடும்பம்" },
    { week: "2வது திங்கள்", morning: "திரு. ஜ. வரதன் குடும்பம்", noon: "திரு. கு. தேவதாஸ் குடும்பம்", evening: "திரு. கு. தர்மலிங்கம் குடும்பம்" },
    { week: "3வது திங்கள்", morning: "திரு. வா. முத்துக்கிருஷ்ணன் குடும்பம்", noon: "சி. மயில்வாகனம் குடும்பம்", evening: "திரு. கு. சின்னராசா குடும்பம்" },
    { week: "4வது திங்கள்", morning: "திருமதி க. அற்புதராணி குடும்பம்", noon: "நா. சிவானந்தம் குடும்பம்", evening: "திரு. இ. தெய்வேந்திரம் குடும்பம்" },
    { week: "5வது திங்கள்", morning: "திரு. இ. சண்முகலிங்கம் குடும்பம்", noon: "திரு. அ. வரதராசா குடும்பம்", evening: "திரு. ம. இரவீந்திரன் குடும்பம்" },
  ];

  const shivarathriSponsors = [
    "திரு. செல்லையா சிவபாலன் குடும்பம் (1ஆம் காலம்)",
    "வி. சந்திரலிங்கம் குடும்பம் (2ஆம் காலம்)",
    "திரு. மு. கிருபாகரன் குடும்பம் (3ஆம் காலம்)",
    "சி. சரவணமுத்து குடும்பம் (4ஆம் காலம்)",
  ];

  const navarathriSponsors = [
    { day: "1ஆம் நாள்", sponsor: "திரு. மு. அரியரத்தினம் குடும்பம்" },
    { day: "2ஆம் நாள்", sponsor: "திரு. சு. ஜெயக்குமார் குடும்பம்" },
    { day: "3ஆம் நாள்", sponsor: "திரு. சி. கார்த்திகேசு குடும்பம்" },
    { day: "4ஆம் நாள்", sponsor: "ஜ. மயில்வாகனம் குடும்பம்" },
    { day: "5ஆம் நாள்", sponsor: "சி. கந்தையா குடும்பம்" },
    { day: "6ஆம் நாள்", sponsor: "திரு. வ. தர்மலிங்கம் குடும்பம்" },
    { day: "7ஆம் நாள்", sponsor: "திரு. த. விஜயரட்ணம் குடும்பம்" },
    { day: "8ஆம் நாள்", sponsor: "திரு. இ. குலசேகரம் குடும்பம்" },
    { day: "9ஆம் நாள்", sponsor: "த. சிவராம்பு குடும்பம்" },
    { day: "10ஆம் நாள் (மாநோன்பு உற்சவம்)", sponsor: "செ. உதயராசா குடும்பம்" },
  ];

  const gowriKappuSponsors = [
    "01. திரு. இ. சின்னத்தம்பி ஆசிரியர் குடும்பம்",
    "02. திரு. ச. முரளிதாஸ் குடும்பம்",
    "03. சி. சரவணமுத்து குடும்பம்",
    "04. திருமதி சசிகலா அம்பிகைபாகன் குடும்பம்",
    "05. திரு. இ. கந்தசாமி குடும்பம்",
    "06. திரு. வா. முத்துக்கிருஷ்ணன் குடும்பம்",
    "07. திரு. க. தெய்வேந்திரம் குடும்பம்",
    "08. திரு. ந. கோபாலரட்ணம் குடும்பம்",
    "09. திரு. பா. நாகராசா குடும்பம்",
    "10. திரு. க. சிவதாஸ் குடும்பம்",
    "11. திரு. கி. வசந்தராசா குடும்பம்",
    "12. திரு. கு. தர்மலிங்கம் குடும்பம்",
    "13. திருமதி கீதா கந்தசாமி குடும்பம்",
    "14. திரு. சி. கோபாலப்பிள்ளை குடும்பம்",
    "15. திரு. இ. தங்கவேலு குடும்பம்",
    "16. திரு. து. காந்தரூபன் குடும்பம்",
    "17. திரு. பூ. வேணிலிங்கம் குடும்பம்",
    "18. திரு. கு. சின்னராசா குடும்பம்",
    "19. திரு. வி. குணேஸ்வரன் குடும்பம்",
    "20. திரு. ஜெ. சஞ்சீவகுமார் குடும்பம்",
    "21. திருமதி க. தங்கமயில் குடும்பம் (கேதார கௌரி விரத பூர்த்தி)",
  ];

  const kanthasastiSponsors = [
    "01. திரு. ஆ. தனபாலசிங்கம் குடும்பம்",
    "02. திரு. க. பாலசுந்தரம் குடும்பம்",
    "03. திரு. வ. தர்மகுலசிங்கம் குடும்பம்",
    "04. திரு. ஜெ. பவானிநேசம் குடும்பம்",
    "05. திரு. செ. மனோகரன் குடும்பம்",
    "06. திரு. க. சந்திரலிங்கம் குடும்பம்",
    "07. திரு. ம. சிவராசா குடும்பம் (சூரசம்ஹார உதயம்)",
  ];

  const thiruvempavaiSponsors = [
    { day: "01", sponsor: "நா. செல்லையா குடும்பம்" },
    { day: "02", sponsor: "க. உமாமகேஸ்வரன் (அழகு) குடும்பம்" },
    { day: "03", sponsor: "ஆலய அடியார்கள் குடும்பம்" },
    { day: "04", sponsor: "வ. சந்திரம் குடும்பம்" },
    { day: "05", sponsor: "திரு. நா. இரத்தினம் குடும்பம்" },
    { day: "06", sponsor: "வ. பொன்னுச்சுவாமி குடும்பம்" },
    { day: "07", sponsor: "வ. பாலசுந்தரம் குடும்பம்" },
    { day: "08", sponsor: "திரு. சி. தர்மலிங்கம் குடும்பம்" },
    { day: "09", sponsor: "த. சிவராம்பு குடும்பம்" },
    { day: "10 (உதயம்)", sponsor: "த. செல்லத்துரை குடும்பம் – உதயம்" },
    { day: "10 (மகேஸ்வர பூஜை)", sponsor: "மகேஸ்வர பூஜை உபயகாரர்கள் – மதியம்" },
  ];

  const kootuPrarthanaiSponsors = [
    "01. திரு. வி. உதயகுமார் குடும்பம்",
    "02. திரு. இ. இராஜகோபால் குடும்பம்",
    "03. திரு. இ. லெட்சுமி காந்தன் குடும்பம்",
    "04. திரு. க. மகாலிங்கம் குடும்பம்",
    "05. திரு. வே. கந்தையா குடும்பம்",
    "06. வ. பொன்னுச்சுவாமி குடும்பம்",
    "07. திரு. ச. வெட்சணாமூர்த்தி குடும்பம்",
    "08. த. சிவராம்பு குடும்பம்",
    "09. திரு. கி. இராஜேந்திரம் குடும்பம்",
    "10. த. நடராசா குடும்பம்",
    "11. திரு. அ. விஸ்வலிங்கம் குடும்பம்",
    "12. ஜ. மயில்வாகனம் குடும்பம்",
    "13. திரு. வே. காங்கேயன் குடும்பம்",
    "14. திரு. ந. கனகசபை குடும்பம்",
    "15. திரு. வா. முத்துக்கிருஷ்ணன் குடும்பம்",
    "16. திரு. வ. சுப்பிரமணியம் குடும்பம்",
    "17. கி. ஜெயபாலன் குடும்பம்",
    "18. ஜ. யோகலிங்கம் குடும்பம்",
    "19. திரு. இ. தம்பையா குடும்பம்",
    "20. திரு. க. தர்மலிங்கம் குடும்பம்",
    "21. திரு. கந்தசாமி குடும்பம்",
    "22. சி. கோபாலப்பிள்ளை குடும்பம்",
    "23. திரு. க. சிந்துஜன் குடும்பம்",
    "24. திரு. ந. ஜயாத்துரை குடும்பம்",
    "25. திரு. ஜ. கோ. சந்திரசேகரன் குடும்பம்",
    "26. திரு. சி. முருகேசு குடும்பம்",
    "27. திரு. செ. மனோகரன் குடும்பம்",
    "28. திருமதி வ. நாகேந்திரம் குடும்பம்",
    "29. திரு. செ. பத்மநாதன் குடும்பம்",
    "30. திரு. சி. கந்தசாமி குடும்பம்",
    "31. திரு. க. தங்கரத்தினம் குடும்பம்",
    "32. ச. மாணிக்கம் குடும்பம்",
    "33. அ. விவேகானந்தன் குடும்பம்",
    "34. திரு. கிருபரன் குடும்பம்",
    "35. திரு. இ. சுப்பிரமணியம் குடும்பம்",
    "36. திரு. சி. ஜெனார்த்தன் குடும்பம்",
    "37. சி. மயில்வாகனம் குடும்பம்",
    "38. நா. இரத்தினம் குடும்பம்",
    "39. திரு. பத்மநாதன் சாந்தன் குடும்பம்",
    "40. திரு. ப. ஸ்ரீதரன் குடும்பம்",
    "41. திரு. இ. ஸ்ரீதர் குடும்பம்",
    "42. திரு. பொ. சின்னத்தம்பி குடும்பம்",
    "43. திரு. வே. தயாபரன் குடும்பம்",
    "44. திரு. அ. அருள்நிதி குடும்பம்",
    "45. திரு. சி. சிவபாலன் குடும்பம்",
    "46. திரு. மு. அரியரத்தினம் குடும்பம்",
    "47. திரு. எஸ். ஜெயசந்திரன் குடும்பம்",
    "48. திருமதி கெ. பாலாம்பிகை குடும்பம்",
    "49. கந்தசாமி ஆசாரியார் குடும்பம்",
    "50. திரு. க. ஜெயக்குமார் குடும்பம்",
    "51. திரு. க. சுப்பிரமணியம் குடும்பம்",
    "52. ஆலய பொது அடியார்கள்",
  ];

  const specialEvents = [
    { name: "தை மாத அமாவாசை / அபிராமிப்பட்டர் தினம்", sponsor: "சிவஸ்ரீ இ. தேவரூபக் குருக்கள்" },
    { name: "பங்குனி உத்தரம்", sponsor: "திரு. சி. கந்தசாமி குடும்பம் (கனடா)" },
    { name: "கும்பாபிஷேக தின விழா", sponsor: "திரு. சண்முகநாதன் சந்திரமோகன் (கண்ணன்)" },
    { name: "சித்திரை வருடப்பிறப்பு அபிஷேகம்", sponsor: "திரு. வி. மகாலிங்கம் குடும்பம்" },
    { name: "ஆனி உத்தீரம்", sponsor: "திரு. தி. சூரியகுமார் குடும்பம்" },
    { name: "ஆடிப்பூர ருது சாந்தி விழா (பகல்)", sponsor: "நாகம்மா மகள் மங்களம் குடும்பம்" },
    { name: "ஆடிப்பூர ருது சாந்தி விழா (இரவு)", sponsor: "ஆலய இந்து இளைஞர்கள்" },
    { name: "வரலட்சுமி விரதம்", sponsor: "திருமதி லலிதாஞ்சலி (லலிதா) ஜங்கரன் குடும்பம்" },
    { name: "தீபாவளி காலை அபிஷேகம்", sponsor: "திரு. எஸ். ஜெகநாதன் குடும்பம்" },
    { name: "கார்த்திகை விளக்கீடு", sponsor: "வ. கிருஷ்ணசாமி குடும்பம்" },
    { name: "விநாயகசஷ்டி விரதம்", sponsor: "திரு. செ. ஜெயராமநாதன் (ரவி) குடும்பம்" },
  ];

  const feesList = [
    { id: 1, service: "பூசையில் படம் எடுத்தல்", fee: "ரூ. 500", note: "முன்பதிவு தேவை" },
    { id: 2, service: "குழந்தை எடுத்தல்", fee: "ரூ. 300", note: "அர்ச்சனையுடன்" },
    { id: 3, service: "குழந்தைக்குப் பால் பருக்கல்", fee: "ரூ. 300", note: "முதன்முறை உணவு" },
    { id: 4, service: "காவடி எடுத்தல்", fee: "பரிபாலன சபை", note: "முற்கூட்டிய அனுமதி தேவை" },
    { id: 5, service: "பால் செம்பு எடுத்தல்", fee: "ரூ. 100", note: "அபிஷேக பால்" },
    { id: 6, service: "பூசை கட்டுதல்", fee: "ரூ. 300", note: "விசேட அர்ச்சனை & சங்கல்பம்" },
    { id: 7, service: "காது குத்துதல்", fee: "ரூ. 300", note: "பாரம்பரிய சடங்கு" },
    { id: 8, service: "கற்பூரச் சட்டி எடுத்தல்", fee: "ரூ. 50", note: "நேர்த்திக்கடன்" },
    { id: 9, service: "பொங்கல் பொங்குதல்", fee: "ரூ. 100", note: "ஆலய வளாகத்தில்" },
  ];

  const matchesSearch = (text: string) => {
    if (!searchQuery) return true;
    return text.toLowerCase().includes(searchQuery.toLowerCase());
  };

  return (
    <div className="min-h-screen bg-[#FFF8DC] py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-block bg-[#8B0000] text-[#FFD700] px-4 py-1.5 rounded-full text-xs font-bold mb-3 shadow">
            பதிவு இலக்கம்: HA/05/JA/648
          </div>
          <p className="text-[#8B0000] font-bold tracking-widest text-sm mb-1">
            ஓம் விராட்விஷ்வபிரமனே நமஹ
          </p>
          <h1 className="text-3xl md:text-5xl text-[#8B0000] font-extrabold mb-3">
            வருடம் தோறும் நடைபெறும் பூஜை உபயகாரர்கள் விபரம்
          </h1>
          <p className="text-gray-800 font-semibold max-w-3xl mx-auto text-base md:text-lg mb-2">
            சாவகச்சேரி சங்கத்தானை ஈழவாரியம்பதியுறை அருள்மிகு ஸ்ரீ மீனாட்சி அம்மன் தேவஸ்தானம்
          </p>
          <div className="w-24 h-1 bg-[#8B0000] mx-auto mt-4 mb-6"></div>

          {/* Search Box */}
          <div className="max-w-xl mx-auto relative">
            <Search className="w-5 h-5 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="உபயகாரர் பெயர் அல்லது விழாவின் பெயரை தேடவும்..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-white rounded-full border-2 border-[#FFD700] focus:border-[#8B0000] focus:outline-none shadow-md text-gray-800"
            />
          </div>
        </motion.div>

        {/* Tab Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 max-w-5xl mx-auto">
          {[
            { id: "all", label: "அனைத்தும் (All)" },
            { id: "mahotsavam", label: "மகோற்சவம் (12 நாட்கள்)" },
            { id: "monthly", label: "மாத பூஜைகள் (12 மாதங்கள்)" },
            { id: "festivals", label: "விசேட விழாக்கள்" },
            { id: "navarathri", label: "நவராத்திரி (10 நாட்கள்)" },
            { id: "gowri", label: "கௌரி காப்பு (21 நாட்கள்)" },
            { id: "kanthasasti", label: "கந்தசஷ்டி (7 நாட்கள்)" },
            { id: "thiruvasagam", label: "திருவெம்பாவை (10 நாட்கள்)" },
            { id: "kootu", label: "கூட்டுப் பிரார்த்தனை (52)" },
            { id: "fees", label: "நேர்த்திக்கடன் கட்டணங்கள்" },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-full text-xs md:text-sm font-bold transition-all shadow-sm ${
                activeTab === tab.id
                  ? "bg-[#8B0000] text-[#FFD700] scale-105 shadow-md"
                  : "bg-white text-gray-700 hover:bg-[#FFD700]/20 border border-[#FFD700]"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* SECTION 1: Mahotsavam Sponsors */}
        {(activeTab === "all" || activeTab === "mahotsavam") && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-5xl mx-auto mb-16 bg-white rounded-2xl shadow-xl overflow-hidden border-4 border-[#FFD700]"
          >
            <div className="bg-gradient-to-r from-[#8B0000] to-[#660000] p-6 text-white flex items-center justify-between">
              <div>
                <h2 className="text-2xl font-bold text-[#FFD700] flex items-center gap-2">
                  <Sparkles className="w-6 h-6" /> 1. வருடாந்த மகோற்சவ உபயகாரர்கள் (12 திருவிழாக்கள்)
                </h2>
                <p className="text-xs md:text-sm text-gray-200 mt-1">
                  கொடியேற்றம் முதல் தீர்த்தோற்சவம், பூங்காவனம் மற்றும் வைரவர் சாந்தி வரையிலான உபய விபரம்
                </p>
              </div>
            </div>

            <div className="p-6 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FFF8DC] text-[#8B0000] border-b-2 border-[#FFD700]">
                    <th className="p-3 font-bold w-48">திருவிழா</th>
                    <th className="p-3 font-bold">உற்சவ விபரம்</th>
                    <th className="p-3 font-bold">உபயகாரர்கள் குடும்பம்</th>
                  </tr>
                </thead>
                <tbody>
                  {mahotsavamSponsors
                    .filter((row) => matchesSearch(row.day + row.event + row.sponsor))
                    .map((item, idx) => (
                      <tr key={idx} className={`border-b border-gray-100 ${idx % 2 === 0 ? "bg-[#FFF8DC]/20" : "bg-white"} hover:bg-[#FFD700]/10`}>
                        <td className="p-3 font-bold text-[#8B0000]">{item.day}</td>
                        <td className="p-3 text-gray-800 font-semibold">{item.event}</td>
                        <td className="p-3 text-gray-700">{item.sponsor}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* SECTION 2: Monthly Poojas */}
        {(activeTab === "all" || activeTab === "monthly") && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-5xl mx-auto mb-16 bg-white rounded-2xl shadow-xl overflow-hidden border-4 border-[#8B0000]"
          >
            <div className="bg-gradient-to-r from-[#FFD700] to-[#FFA500] p-6 text-[#8B0000]">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Calendar className="w-6 h-6" /> 2. மாத பூஜை உபயகாரர்கள் விபரம் (12 தமிழ் மாதங்கள்)
              </h2>
              <p className="text-xs md:text-sm text-gray-800 mt-1">
                ஒவ்வொரு தமிழ் மாதத்திற்கும் காலை (7.30), மதியம் (11.00), மாலை (5.00) பூஜை உபயகாரர்கள்
              </p>
            </div>

            <div className="p-6 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#8B0000] text-[#FFD700]">
                    <th className="p-3 font-bold w-24">மாதம்</th>
                    <th className="p-3 font-bold">காலை பூஜை (7.30 – 8.30)</th>
                    <th className="p-3 font-bold">மதிய பூஜை (11.00 – 12.00)</th>
                    <th className="p-3 font-bold">மாலை பூஜை (5.00 – 6.00)</th>
                  </tr>
                </thead>
                <tbody>
                  {monthlyPoojas
                    .filter((row) => matchesSearch(row.month + row.morning + row.noon + row.evening))
                    .map((item, idx) => (
                      <tr key={idx} className={`border-b border-gray-200 ${idx % 2 === 0 ? "bg-[#FFF8DC]/20" : "bg-white"} hover:bg-[#FFD700]/10`}>
                        <td className="p-3 font-bold text-[#8B0000] text-lg">{item.month}</td>
                        <td className="p-3 text-gray-700">{item.morning}</td>
                        <td className="p-3 text-gray-700">{item.noon}</td>
                        <td className="p-3 text-gray-700">{item.evening}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* SECTION 3: Special Festivals & Panguni Thingal */}
        {(activeTab === "all" || activeTab === "festivals") && (
          <div className="max-w-5xl mx-auto mb-16 space-y-12">
            {/* Panguni Thingal */}
            <div className="bg-white rounded-2xl shadow-xl overflow-hidden border-4 border-[#FFD700]">
              <div className="bg-gradient-to-r from-[#8B0000] to-[#660000] p-6 text-white">
                <h3 className="text-2xl font-bold text-[#FFD700]">பங்குனித் திங்கள் உபயகாரர்கள் (1 முதல் 5 திங்கள் வரை)</h3>
              </div>
              <div className="p-6 overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#FFF8DC] text-[#8B0000]">
                      <th className="p-3 font-bold">திங்கள்</th>
                      <th className="p-3 font-bold">காலை பூஜை</th>
                      <th className="p-3 font-bold">மதிய பூஜை</th>
                      <th className="p-3 font-bold">மாலை பூஜை</th>
                    </tr>
                  </thead>
                  <tbody>
                    {panguniThingal.map((row, idx) => (
                      <tr key={idx} className="border-b border-gray-100 hover:bg-[#FFF8DC]/30">
                        <td className="p-3 font-bold text-[#8B0000]">{row.week}</td>
                        <td className="p-3 text-gray-700">{row.morning}</td>
                        <td className="p-3 text-gray-700">{row.noon}</td>
                        <td className="p-3 text-gray-700">{row.evening}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Shivarathri & Special Festivals */}
            <div className="grid md:grid-cols-2 gap-8">
              {/* Shivarathri */}
              <div className="bg-white p-6 rounded-2xl shadow-xl border-4 border-[#8B0000]">
                <h3 className="text-xl font-bold text-[#8B0000] mb-4 pb-2 border-b-2 border-[#FFD700]">
                  மகா சிவராத்திரி (4 கால பூஜை உபயகாரர்கள்)
                </h3>
                <ul className="space-y-3">
                  {shivarathriSponsors.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-gray-700 font-medium">
                      <CheckCircle2 className="w-5 h-5 text-[#8B0000] flex-shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Special Celebrations Table */}
              <div className="bg-white p-6 rounded-2xl shadow-xl border-4 border-[#FFD700]">
                <h3 className="text-xl font-bold text-[#8B0000] mb-4 pb-2 border-b-2 border-[#8B0000]">
                  விசேட விரதங்கள் & திருநாள் உபயகாரர்கள்
                </h3>
                <div className="space-y-2.5 max-h-80 overflow-y-auto pr-2">
                  {specialEvents.map((item, idx) => (
                    <div key={idx} className="p-2.5 bg-[#FFF8DC]/40 rounded-lg border border-[#FFD700]/30 text-sm">
                      <p className="font-bold text-[#8B0000]">{item.name}</p>
                      <p className="text-gray-700 text-xs mt-0.5">உபயம்: {item.sponsor}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* SECTION 4: Navarathri (10 days) */}
        {(activeTab === "all" || activeTab === "navarathri") && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-5xl mx-auto mb-16 bg-white rounded-2xl shadow-xl overflow-hidden border-4 border-[#8B0000]"
          >
            <div className="bg-gradient-to-r from-[#8B0000] to-[#660000] p-6 text-[#FFD700]">
              <h2 className="text-2xl font-bold">நவராத்திரி விழா உபயகாரர்கள் (10 நாட்கள்)</h2>
              <p className="text-xs md:text-sm text-gray-200 mt-1">10வது நாள் – மாநோன்பு உற்சவம்</p>
            </div>
            <div className="p-6 grid sm:grid-cols-2 gap-4">
              {navarathriSponsors.map((row, idx) => (
                <div key={idx} className="p-3 bg-[#FFF8DC]/40 rounded-xl border border-[#FFD700] flex justify-between items-center">
                  <span className="font-bold text-[#8B0000] text-sm">{row.day}:</span>
                  <span className="text-gray-700 text-sm font-medium">{row.sponsor}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* SECTION 5: Gowri Kappu & Kanthasasti */}
        {(activeTab === "all" || activeTab === "gowri" || activeTab === "kanthasasti") && (
          <div className="max-w-5xl mx-auto mb-16 grid md:grid-cols-2 gap-8">
            {/* Gowri Kappu 21 days */}
            {(activeTab === "all" || activeTab === "gowri") && (
              <div className="bg-white p-6 rounded-2xl shadow-xl border-4 border-[#FFD700]">
                <h3 className="text-xl font-bold text-[#8B0000] mb-2 pb-2 border-b-2 border-[#8B0000]">
                  கௌரி காப்பு தின உபயகாரர்கள் (21 நாட்கள்)
                </h3>
                <p className="text-xs text-gray-600 mb-4">கேதார கௌரி விரத பூர்த்தி உள்ளிட்ட 21 நாள் உபயகாரர் விபரம்</p>
                <div className="space-y-1.5 max-h-96 overflow-y-auto pr-2 text-sm text-gray-700">
                  {gowriKappuSponsors.map((sponsor, idx) => (
                    <div key={idx} className="p-2 hover:bg-[#FFF8DC] rounded border-b border-gray-100">
                      {sponsor}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Kanthasasti 7 days */}
            {(activeTab === "all" || activeTab === "kanthasasti") && (
              <div className="bg-white p-6 rounded-2xl shadow-xl border-4 border-[#8B0000]">
                <h3 className="text-xl font-bold text-[#8B0000] mb-2 pb-2 border-b-2 border-[#FFD700]">
                  கந்தசஷ்டி விரத உபயகாரர்கள் (7 நாட்கள்)
                </h3>
                <p className="text-xs text-gray-600 mb-4">சூரசம்ஹார பெருவிழா உள்ளிட்ட 7 நாள் விரத உபயகாரர் விபரம்</p>
                <div className="space-y-2">
                  {kanthasastiSponsors.map((sponsor, idx) => (
                    <div key={idx} className="p-2.5 bg-[#FFF8DC]/40 rounded-lg border border-[#FFD700]/30 text-sm font-medium text-gray-700">
                      {sponsor}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* SECTION 6: Thiruvempavai (10 days) */}
        {(activeTab === "all" || activeTab === "thiruvasagam") && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-5xl mx-auto mb-16 bg-white rounded-2xl shadow-xl overflow-hidden border-4 border-[#FFD700]"
          >
            <div className="bg-gradient-to-r from-[#8B0000] to-[#660000] p-6 text-white">
              <h2 className="text-2xl font-bold text-[#FFD700]">திருவெம்பாவை & மகேஸ்வர பூஜை உபயகாரர்கள் (10 நாட்கள்)</h2>
            </div>
            <div className="p-6 grid sm:grid-cols-2 gap-4">
              {thiruvempavaiSponsors.map((row, idx) => (
                <div key={idx} className="p-3 bg-[#FFF8DC]/30 rounded-xl border border-[#FFD700] flex justify-between items-center">
                  <span className="font-bold text-[#8B0000] text-sm">நாள் {row.day}:</span>
                  <span className="text-gray-700 text-sm">{row.sponsor}</span>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* SECTION 7: Kootu Prarthanai (52 Sponsors) */}
        {(activeTab === "all" || activeTab === "kootu") && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-5xl mx-auto mb-16 bg-white rounded-2xl shadow-xl overflow-hidden border-4 border-[#8B0000]"
          >
            <div className="bg-gradient-to-r from-[#FFD700] to-[#FFA500] p-6 text-[#8B0000]">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Users className="w-6 h-6" /> கூட்டுப் பிரார்த்தனை பூஜை உபயகாரர்கள் (52 வாரங்கள் பட்டியல்)
              </h2>
              <p className="text-xs md:text-sm text-gray-800 mt-1">
                ஆண்டு முழுவதும் தொடர்ச்சியாக நடைபெறும் கூட்டுப் பிரார்த்தனை உபயகாரர்கள்
              </p>
            </div>
            <div className="p-6">
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-2.5 max-h-96 overflow-y-auto pr-2">
                {kootuPrarthanaiSponsors
                  .filter((s) => matchesSearch(s))
                  .map((sponsor, idx) => (
                    <div key={idx} className="p-2.5 bg-[#FFF8DC]/40 rounded-lg border border-[#FFD700]/40 text-xs md:text-sm font-medium text-gray-700">
                      {sponsor}
                    </div>
                  ))}
              </div>
            </div>
          </motion.div>
        )}

        {/* SECTION 8: Special Offerings Fee Table */}
        {(activeTab === "all" || activeTab === "fees") && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-5xl mx-auto mb-16 bg-white rounded-2xl shadow-xl overflow-hidden border-4 border-[#FFD700]"
          >
            <div className="bg-gradient-to-r from-[#8B0000] to-[#660000] p-6 text-[#FFD700]">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Award className="w-6 h-6" /> விசேட உபயங்கள் மற்றும் நேர்த்திக்கடன்களுக்கான கட்டண விபரம்
              </h2>
              <p className="text-xs md:text-sm text-gray-200 mt-1">
                பூசை கட்டுதல், அபிஷேகம் மற்றும் நேர்த்திகளைச் செய்ய விரும்புபவர்கள் முற்கூட்டியே தொடர்பு கொள்ளவும்
              </p>
            </div>

            <div className="p-6 overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-[#FFF8DC] text-[#8B0000]">
                    <th className="p-3 font-bold w-16">இல.</th>
                    <th className="p-3 font-bold">நேர்த்தி / வழிபாட்டு சேவை</th>
                    <th className="p-3 font-bold">கட்டணம் (ரூபா)</th>
                    <th className="p-3 font-bold">குறிப்பு</th>
                  </tr>
                </thead>
                <tbody>
                  {feesList.map((row) => (
                    <tr key={row.id} className="border-b border-gray-100 hover:bg-[#FFF8DC]/30">
                      <td className="p-3 font-bold text-gray-600">{row.id}</td>
                      <td className="p-3 font-semibold text-[#8B0000]">{row.service}</td>
                      <td className="p-3 font-bold text-[#8B0000]">
                        <span className="bg-[#FFD700]/30 px-3 py-1 rounded-full border border-[#FFD700]">
                          {row.fee}
                        </span>
                      </td>
                      <td className="p-3 text-xs text-gray-500">{row.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        )}

        {/* SECTION 9: Committee Notice & Contacts */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-5xl mx-auto bg-gradient-to-r from-[#8B0000] to-[#660000] text-white p-8 rounded-2xl shadow-2xl border-4 border-[#FFD700]"
        >
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <h3 className="text-2xl font-bold text-[#FFD700] mb-3">காணிக்கை & பற்றுச்சீட்டு தொடர்பான முக்கிய குறிப்பு</h3>
              <p className="text-sm leading-relaxed mb-4 text-gray-100">
                பூஜைகள், அபிஷேகங்கள், உற்சவங்கள், நேர்த்திக்கடன்கள், அன்பளிப்புக்கள் செய்கின்ற அடியார்கள் பரிபாலன சபையுடன் தொடர்பு கொண்டு அதற்கான பணத்தினைச் செலுத்தி பற்றுச்சீட்டினைப் (Receipt) பெற்றுக் கொள்ளுமாறு கேட்டுக்கொள்கின்றோம்.
              </p>
              <div className="bg-[#FFD700] text-[#8B0000] p-3 rounded-lg font-bold text-center text-sm shadow">
                அர்ச்சனை சீட்டை பெற்று அர்ச்சனை செய்யவும்.
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-[#FFD700]/40">
              <h4 className="text-lg font-bold text-[#FFD700] mb-4 flex items-center gap-2">
                <Phone className="w-5 h-5" /> ஆலய பரிபாலன சபை தொடர்பு விபரங்கள்:
              </h4>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between items-center border-b border-white/10 pb-2">
                  <span className="font-medium">தலைவர் (President):</span>
                  <a href="tel:0773288229" className="text-[#FFD700] font-bold hover:underline">077 328 8229</a>
                </div>
                <div className="flex justify-between items-center border-b border-white/10 pb-2">
                  <span className="font-medium">செயலாளர் (Secretary):</span>
                  <a href="tel:0772200646" className="text-[#FFD700] font-bold hover:underline">077 220 0646</a>
                </div>
                <div className="flex justify-between items-center">
                  <span className="font-medium">பொருளாளர் (Treasurer):</span>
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
