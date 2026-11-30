import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { Settings, Save, RotateCcw, CheckCircle2 } from "lucide-react";
import { settingsAPI } from "../../utils/api";
import {
  DEFAULT_SITE_SETTINGS,
  SiteSettings,
} from "../../data/siteSettingsData";
import { toast } from "sonner";

export function SiteSettingsManagementPage() {
  const [formData, setFormData] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      setLoading(true);
      const res = await settingsAPI.get();
      if (res.settings) {
        setFormData({
          ...DEFAULT_SITE_SETTINGS,
          ...(res.settings as Partial<SiteSettings>),
        });
      }
    } catch (e: any) {
      console.error("Error loading settings:", e);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (
    field: keyof SiteSettings,
    value: string
  ) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    try {
      await settingsAPI.save(formData as unknown as Record<string, unknown>);
      toast.success("அனைத்து முகப்புத் தகவல்களும் வெற்றிகரமாக சேமிக்கப்பட்டன!");
    } catch (error: any) {
      console.error("Save settings error:", error);
      toast.error(error?.message || "Failed to save settings");
    } finally {
      setSaving(false);
    }
  };

  const handleResetToDefault = () => {
    if (confirm("இயல்புநிலை (Default) தகவல்களுக்கு மீட்டமைக்கவா?")) {
      setFormData(DEFAULT_SITE_SETTINGS);
      toast.info("Default settings loaded. Click Save to apply.");
    }
  };

  if (loading) {
    return (
      <div className="p-8 text-center text-gray-600">
        <div className="w-10 h-10 border-4 border-[#FFD700] border-t-[#8B0000] rounded-full animate-spin mx-auto mb-3"></div>
        <p>தகவல்கள் ஏற்றப்படுகின்றன...</p>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-gradient-to-r from-[#8B0000] to-[#660000] p-6 rounded-2xl shadow-lg mb-6 text-white flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4"
      >
        <div>
          <h2 className="text-xl sm:text-2xl font-black text-[#FFD700] flex items-center gap-2">
            <Settings className="w-6 h-6" />
            <span>முகப்பு பக்க உரைகள் & தொடர்பு விபரங்கள் நிர்வாகம்</span>
          </h2>
          <p className="text-xs sm:text-sm text-gray-200 mt-1">
            Edit Home Hero text, Marquee announcement, Next Festival countdown, and phone numbers in real-time.
          </p>
        </div>
        <button
          type="button"
          onClick={handleResetToDefault}
          className="flex items-center gap-1.5 px-3 py-2 bg-white/10 hover:bg-white/20 text-[#FFD700] rounded-lg text-xs font-semibold border border-[#FFD700]/30 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset to Default</span>
        </button>
      </motion.div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* 1. Scrolling Marquee Announcement */}
        <div className="bg-white p-6 rounded-2xl shadow border-l-4 border-amber-500 space-y-4">
          <h3 className="text-lg font-bold text-[#8B0000] flex items-center gap-2">
            <span>📢</span>
            <span>மேல் ஓடும் அறிவிப்பு உரை (Marquee Running Text)</span>
          </h3>
          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              மேல் பகுதியில் தொடர்ந்து ஓடும் அறிவிப்பு உரை (Marquee Bar Text):
            </label>
            <input
              type="text"
              value={formData.marqueeText}
              onChange={(e) => handleChange("marqueeText", e.target.value)}
              className="w-full p-3 border-2 border-amber-200 rounded-xl focus:border-[#8B0000] outline-none text-sm font-medium"
              placeholder="உதாரணம்: மாசி மக மகோற்சவ பெருவிழா..."
            />
          </div>
        </div>

        {/* 2. Top Header Contact Numbers & Reg No */}
        <div className="bg-white p-6 rounded-2xl shadow border-l-4 border-[#8B0000] space-y-4">
          <h3 className="text-lg font-bold text-[#8B0000] flex items-center gap-2">
            <span>📞</span>
            <span>மேல் பட்டி தொடர்பு எண்கள் & விபரம் (Header Contacts)</span>
          </h3>
          <div className="grid sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                தொலைபேசி 1 (Phone 1):
              </label>
              <input
                type="text"
                value={formData.phone1}
                onChange={(e) => handleChange("phone1", e.target.value)}
                className="w-full p-2.5 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                தொலைபேசி 2 (Phone 2):
              </label>
              <input
                type="text"
                value={formData.phone2}
                onChange={(e) => handleChange("phone2", e.target.value)}
                className="w-full p-2.5 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                தொலைபேசி 3 (Phone 3):
              </label>
              <input
                type="text"
                value={formData.phone3}
                onChange={(e) => handleChange("phone3", e.target.value)}
                className="w-full p-2.5 border rounded-lg text-sm"
              />
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4 pt-2">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                மின்னஞ்சல் (Email):
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className="w-full p-2.5 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                பதிவு இலக்கம் (Registration Number):
              </label>
              <input
                type="text"
                value={formData.regNumber}
                onChange={(e) => handleChange("regNumber", e.target.value)}
                className="w-full p-2.5 border rounded-lg text-sm"
              />
            </div>
          </div>
        </div>

        {/* 3. Hero Section Main Text (Left Column) */}
        <div className="bg-white p-6 rounded-2xl shadow border-l-4 border-[#FFD700] space-y-4">
          <h3 className="text-lg font-bold text-[#8B0000] flex items-center gap-2">
            <span>🏛️</span>
            <span>முகப்பு பிரதான உரை & தலைப்புகள் (Hero Section Left Text)</span>
          </h3>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                மேல் வாசகம் (Top Pill Text):
              </label>
              <input
                type="text"
                value={formData.topPillTamil}
                onChange={(e) => handleChange("topPillTamil", e.target.value)}
                className="w-full p-2.5 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                மேல் பதிவு இலக்கம் (Top Pill Reg Text):
              </label>
              <input
                type="text"
                value={formData.topPillReg}
                onChange={(e) => handleChange("topPillReg", e.target.value)}
                className="w-full p-2.5 border rounded-lg text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              இடப் பெயர் / உப தலைப்பு (Sub Location / Slogan):
            </label>
            <input
              type="text"
              value={formData.subLocationTamil}
              onChange={(e) => handleChange("subLocationTamil", e.target.value)}
              className="w-full p-2.5 border rounded-lg text-sm font-semibold text-amber-900"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              ஆலயத்தின் பிரதான தலைப்பு (Main Title - Tamil):
            </label>
            <input
              type="text"
              value={formData.mainTitleTamil}
              onChange={(e) => handleChange("mainTitleTamil", e.target.value)}
              className="w-full p-3 border-2 border-[#FFD700] rounded-xl text-base font-black text-[#8B0000]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              ஆலய ஆங்கில பெயர் (English Name / Title):
            </label>
            <input
              type="text"
              value={formData.englishTitle}
              onChange={(e) => handleChange("englishTitle", e.target.value)}
              className="w-full p-2.5 border rounded-lg text-sm"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              ஆலய அறிமுக விபரம் (Temple Description / History intro):
            </label>
            <textarea
              rows={3}
              value={formData.descriptionTamil}
              onChange={(e) => handleChange("descriptionTamil", e.target.value)}
              className="w-full p-2.5 border rounded-lg text-sm leading-relaxed"
            />
          </div>
        </div>

        {/* 4. Next Festival Countdown Card (Right Column) */}
        <div className="bg-white p-6 rounded-2xl shadow border-l-4 border-red-600 space-y-4">
          <h3 className="text-lg font-bold text-[#8B0000] flex items-center gap-2">
            <span>⏳</span>
            <span>அடுத்த பெருவிழா & நேரக்கணிப்பு அட்டை (Countdown Festival Card)</span>
          </h3>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                அட்டை மேல் குறிச்சொல் (Tag):
              </label>
              <input
                type="text"
                value={formData.nextFestivalTag}
                onChange={(e) => handleChange("nextFestivalTag", e.target.value)}
                className="w-full p-2.5 border rounded-lg text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">
                கவுண்ட்டவுன் முடியும் திகதி (Target Date):
              </label>
              <input
                type="text"
                value={formData.countdownTargetDate}
                onChange={(e) => handleChange("countdownTargetDate", e.target.value)}
                className="w-full p-2.5 border rounded-lg text-sm"
                placeholder="YYYY-MM-DDTHH:mm:ss (எ.கா: 2027-02-12T00:00:00)"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              பெருவிழா பெயர் (Festival Title):
            </label>
            <input
              type="text"
              value={formData.nextFestivalTitle}
              onChange={(e) => handleChange("nextFestivalTitle", e.target.value)}
              className="w-full p-2.5 border-2 border-amber-300 rounded-lg text-sm font-bold text-[#8B0000]"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              கொடியேற்றம் / நிகழ்வு குறிப்பு (Subtitle / Date info):
            </label>
            <input
              type="text"
              value={formData.nextFestivalSubtitle}
              onChange={(e) => handleChange("nextFestivalSubtitle", e.target.value)}
              className="w-full p-2.5 border rounded-lg text-sm"
            />
          </div>

          {/* Quick Timings in Card */}
          <div className="pt-2 border-t border-gray-100">
            <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider mb-2">
              அட்டையில் உள்ள தினசரி பூசை நேரங்கள் (Card Quick Timings):
            </h4>
            <div className="grid sm:grid-cols-3 gap-3">
              <div>
                <label className="block text-[11px] text-gray-600 mb-1">காலை பூஜை:</label>
                <input
                  type="text"
                  value={formData.cardMorningPooja}
                  onChange={(e) => handleChange("cardMorningPooja", e.target.value)}
                  className="w-full p-2 border rounded text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] text-gray-600 mb-1">மதிய பூஜை:</label>
                <input
                  type="text"
                  value={formData.cardNoonPooja}
                  onChange={(e) => handleChange("cardNoonPooja", e.target.value)}
                  className="w-full p-2 border rounded text-xs"
                />
              </div>
              <div>
                <label className="block text-[11px] text-gray-600 mb-1">மாலை பூஜை:</label>
                <input
                  type="text"
                  value={formData.cardEveningPooja}
                  onChange={(e) => handleChange("cardEveningPooja", e.target.value)}
                  className="w-full p-2 border rounded text-xs"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-gray-700 mb-1">
              பரிபாலன சபை உதவி எண் (Card Helpline Phone):
            </label>
            <input
              type="text"
              value={formData.cardHelpline}
              onChange={(e) => handleChange("cardHelpline", e.target.value)}
              className="w-full p-2.5 border rounded-lg text-sm max-w-xs"
            />
          </div>
        </div>

        {/* Submit Button */}
        <div className="sticky bottom-4 z-20 bg-white/95 backdrop-blur p-4 rounded-2xl shadow-xl border-2 border-[#FFD700] flex justify-end">
          <button
            type="submit"
            disabled={saving}
            className="flex items-center gap-2 px-8 py-3.5 bg-gradient-to-r from-[#8B0000] to-[#660000] text-[#FFD700] font-black rounded-xl hover:shadow-lg transition-all disabled:opacity-60 cursor-pointer text-base"
          >
            {saving ? (
              <span>சேமிக்கப்படுகிறது...</span>
            ) : (
              <>
                <Save className="w-5 h-5" />
                <span>அனைத்து மாற்றங்களையும் சேமி (Save All Text Changes)</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
