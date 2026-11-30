import { motion } from "motion/react";
import { Radio, Youtube, Facebook, ExternalLink, Sparkles, Bell } from "lucide-react";
import { useState, useEffect } from "react";
import { livestreamsAPI, onTempleDataChange } from "../utils/api";

export function LiveStreamingPage() {
  const [facebookLiveUrl, setFacebookLiveUrl] = useState(
    "https://web.facebook.com/srimeenadchiamman1970/live_videos",
  );
  const [facebookPageUrl, setFacebookPageUrl] = useState(
    "https://web.facebook.com/srimeenadchiamman1970",
  );
  const [youtubeChannelUrl, setYoutubeChannelUrl] = useState(
    "https://www.youtube.com/@ammanmeenakshi-svk",
  );
  const [youtubeLiveUrl, setYoutubeLiveUrl] = useState(
    "https://www.youtube.com/@ammanmeenakshi-svk/live",
  );
  const [streams, setStreams] = useState<any[]>([]);
  const [isCurrentlyLive, setIsCurrentlyLive] = useState(false);

  const loadStreams = async () => {
    try {
      const res = await livestreamsAPI.getAll();
      if (res.streams && res.streams.length > 0) {
        setStreams(res.streams);
        let live = false;

        for (const st of res.streams as any[]) {
          if (st.status === "live" || st.status === "active") {
            live = true;
          }
          const plat = String(st.platform || "").toLowerCase();
          const url = String(st.url || "").trim();
          if (plat.includes("fb") || plat.includes("facebook")) {
            if (url) {
              setFacebookLiveUrl(url);
              setFacebookPageUrl(url.replace(/\/live_videos.*$/i, ""));
            }
          } else if (plat.includes("yt") || plat.includes("youtube")) {
            if (url) {
              setYoutubeChannelUrl(url);
              setYoutubeLiveUrl(url.includes("/live") ? url : `${url.replace(/\/+$/, "")}/live`);
            }
          }
        }
        setIsCurrentlyLive(live);
      }
    } catch (e) {
      console.warn("Could not load streams from API:", e);
    }
  };

  useEffect(() => {
    loadStreams();

    const unsubscribe = onTempleDataChange((col) => {
      if (!col || col === "livestreams") {
        loadStreams();
      }
    });

    return unsubscribe;
  }, []);

  return (
    <div className="min-h-screen bg-[#FFFDF5] py-12 md:py-16 text-gray-800">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <div className="inline-flex items-center gap-2 bg-[#8B0000]/10 text-[#8B0000] px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold mb-3 border border-[#8B0000]/20">
            <Radio className="w-4 h-4 text-red-600 animate-pulse" />
            <span>{isCurrentlyLive ? "இப்போது நேரலை ஒளிபரப்பாகிறது" : "நேரலை தரிசனம்"}</span>
          </div>

          <h1 className="text-3xl md:text-5xl font-black text-[#8B0000] tracking-tight mb-2">
            நேரடி ஒளிபரப்பு
          </h1>
          <h2 className="text-lg md:text-2xl text-amber-700 font-semibold mb-3">
            Live Streaming
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            ஈழவாரியம்பதியுறை அருள்மிகு ஸ்ரீ மீனாட்சி அம்பாள் தேவஸ்தானத்தின் நித்திய பூஜைகள், 
            விசேட திருவிழாக்கள் மற்றும் உற்சவ நிகழ்வுகளை உலகெங்கும் உள்ள பக்தர்கள் 
            எமது உத்தியோகபூர்வ YouTube மற்றும் Facebook பக்கங்கள் ஊடாக நேரடியாகத் தரிசிக்கலாம்.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-transparent via-[#8B0000] to-transparent mx-auto mt-4"></div>
        </motion.div>

        {/* Live Channels Quick Hub */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mb-12 bg-gradient-to-br from-[#4A0000] via-[#750000] to-[#990000] rounded-2xl p-6 md:p-8 text-white shadow-2xl border-4 border-[#FFD700]"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="space-y-2 text-center md:text-left">
              <span className="bg-[#FFD700] text-[#700000] text-xs font-black uppercase px-3 py-1 rounded-full shadow inline-flex items-center gap-1.5">
                <Radio className="w-3.5 h-3.5 text-red-600 animate-pulse" />
                அதிகாரப்பூர்வ நேரலைத் தளங்கள் (Official Live Channels)
              </span>
              <h3 className="text-2xl md:text-3xl font-extrabold text-[#FFE67C]">
                அம்பாள் நேரடித் தரிசனம் பெற கீழே உள்ள தளங்களைத் தெரிவு செய்க
              </h3>
              <p className="text-gray-200 text-xs md:text-sm max-w-xl">
                ஆலய வழிபாடுகள், விசேட அபிஷேகங்கள் மற்றும் திருவிழாக் கால நிகழ்வுகள் YouTube & Facebook இல் நேரலையாக ஒளிபரப்பப்படும்.
              </p>
            </div>

            {/* Quick Live Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
              <a
                href={facebookLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-[#1877F2] hover:bg-[#1260c7] text-white px-5 py-3 rounded-xl font-bold text-sm shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 border border-white/20"
              >
                <Facebook className="w-5 h-5 fill-white" />
                <span>Facebook Live காண்க</span>
                <ExternalLink className="w-4 h-4 opacity-75" />
              </a>

              <a
                href={youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-red-600 hover:bg-red-700 text-white px-5 py-3 rounded-xl font-bold text-sm shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 border border-white/20"
              >
                <Youtube className="w-5 h-5" />
                <span>YouTube Live காண்க</span>
                <ExternalLink className="w-4 h-4 opacity-75" />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Live Channels Grid (Facebook & YouTube Cards) */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Facebook Live Card */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl overflow-hidden shadow-xl border-2 border-blue-500/40 hover:border-blue-600 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="bg-gradient-to-r from-[#1877F2] to-[#0D5BBF] p-6 text-white">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30">
                    <Facebook className="w-7 h-7 text-white fill-white" />
                  </div>
                  <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full font-bold flex items-center gap-1.5 border border-white/30">
                    <span className="w-2 h-2 bg-red-400 rounded-full animate-pulse"></span>
                    Official Live
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">
                  Facebook நேரடி ஒளிபரப்பு
                </h3>
                <p className="text-blue-100 text-xs">
                  Facebook Live Videos • @srimeenadchiamman1970
                </p>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-gray-700 text-sm leading-relaxed">
                  அருள்மிகு ஸ்ரீ மீனாட்சி அம்பாள் தேவஸ்தானத்தின் உத்தியோகபூர்வ Facebook பக்கத்தில் 
                  தினசரி வழிபாடுகள், உற்சவ ஊர்வலங்கள் மற்றும் திருவிழாக் கால நேரலை வீடியோக்கள் 
                  பதிவேற்றப்படுகின்றன.
                </p>

                <div className="bg-blue-50 p-4 rounded-xl border border-blue-200/60 text-xs text-blue-900 space-y-1">
                  <div className="font-bold flex items-center gap-1.5 text-blue-950">
                    <Sparkles className="w-4 h-4 text-blue-600" />
                    <span>நேரலை வீடியோக்கள் இணைப்பு:</span>
                  </div>
                  <div className="font-mono text-[11px] text-blue-700 break-all select-all pt-1">
                    {facebookLiveUrl}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 pt-0 space-y-2">
              <a
                href={facebookLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-[#1877F2] hover:bg-[#1260c7] text-white py-3 px-4 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
              >
                <Facebook className="w-4 h-4 fill-white" />
                <span>Facebook நேரலை வீடியோக்களைக் காண்க</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <a
                href={facebookPageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-blue-50 hover:bg-blue-100 text-[#1877F2] py-2.5 px-4 rounded-xl font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <span>முழுமையான முகநூல் பக்கத்தைப் பார்வையிட →</span>
              </a>
            </div>
          </motion.div>

          {/* YouTube Live Card */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl overflow-hidden shadow-xl border-2 border-red-500/40 hover:border-red-600 transition-all flex flex-col justify-between"
          >
            <div>
              <div className="bg-gradient-to-r from-red-600 to-red-700 p-6 text-white">
                <div className="flex items-center justify-between mb-3">
                  <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center border border-white/30">
                    <Youtube className="w-7 h-7 text-white" />
                  </div>
                  <span className="bg-white/20 text-white text-xs px-3 py-1 rounded-full font-bold flex items-center gap-1.5 border border-white/30">
                    <span className="w-2 h-2 bg-white rounded-full animate-pulse"></span>
                    HD Stream
                  </span>
                </div>
                <h3 className="text-2xl font-bold text-white mb-1">
                  YouTube நேரடி ஒளிபரப்பு
                </h3>
                <p className="text-red-100 text-xs">
                  YouTube Official Channel • @ammanmeenakshi-svk
                </p>
              </div>

              <div className="p-6 space-y-4">
                <p className="text-gray-700 text-sm leading-relaxed">
                  அம்பாளின் மகா கும்பாபிஷேகம், புதிய நவகலச சிற்பத் தேர்த்திருவிழா, சப்பர பவனி 
                  மற்றும் விசேட அபிஷேக ஆராதனைகளை உயர் தெளிவுத்திறனுடன் (HD) எமது உத்தியோகபூர்வ 
                  யூடியூப் சனலில் நேரடியாகக் கண்டு களிக்கலாம்.
                </p>

                <div className="bg-red-50 p-4 rounded-xl border border-red-200/60 text-xs text-red-900 space-y-1">
                  <div className="font-bold flex items-center gap-1.5 text-red-950">
                    <Bell className="w-4 h-4 text-red-600" />
                    <span>யூடியூப் சனல் இணைப்பு:</span>
                  </div>
                  <div className="font-mono text-[11px] text-red-700 break-all select-all pt-1">
                    {youtubeChannelUrl}
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 pt-0 space-y-2">
              <a
                href={youtubeChannelUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-red-600 hover:bg-red-700 text-white py-3 px-4 rounded-xl font-bold text-sm transition-colors flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
              >
                <Youtube className="w-4 h-4" />
                <span>YouTube சேனலில் நேரலை காண்க</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <a
                href={youtubeLiveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-red-50 hover:bg-red-100 text-red-700 py-2.5 px-4 rounded-xl font-semibold text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <span>நேரலை பக்கத்திற்குச் செல்ல (Live Stream Page) →</span>
              </a>
            </div>
          </motion.div>
        </div>

        {/* Note / Guidance Section */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-gradient-to-r from-[#8B0000] to-[#660000] p-6 md:p-8 rounded-2xl shadow-lg text-white"
        >
          <h4 className="text-[#FFD700] text-lg font-bold mb-3 flex items-center gap-2">
            <span>📌</span> பக்தர்களுக்கான முக்கிய குறிப்பு (Devotees Note):
          </h4>
          <ul className="space-y-2 text-xs md:text-sm text-amber-50 leading-relaxed">
            <li>• நேரலை ஒளிபரப்புக்கள் நிகழ்வு நடைபெறும் போது Facebook மற்றும் YouTube பக்கங்களில் தானாகவே ஆரம்பமாகும்.</li>
            <li>• நேரலை அறிவித்தல்களை உடனுக்குடன் பெற எமது <strong>YouTube சனலை Subscribe</strong> செய்தும், <strong>Facebook பக்கத்தை Follow</strong> செய்தும் வைத்துக்கொள்ளவும்.</li>
            <li>• நேரடி ஒளிபரப்பு இணைய இணைப்பின் வேகத்தில் தங்கியுள்ளதால் சில சமயங்களில் தாமதம் ஏற்படின் பக்கத்தை Refresh செய்து பார்க்கவும்.</li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
