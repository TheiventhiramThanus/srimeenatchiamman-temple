import { motion } from "motion/react";
import { MapPin, Phone, Mail, Clock, Send } from "lucide-react";
import { useState, useEffect } from "react";
import { settingsAPI, onTempleDataChange } from "../utils/api";
import { DEFAULT_SITE_SETTINGS, SiteSettings } from "../data/siteSettingsData";

export function ContactPage() {
  const [settings, setSettings] = useState<SiteSettings>(DEFAULT_SITE_SETTINGS);

  const loadSettings = async () => {
    try {
      const res = await settingsAPI.get();
      if (res.settings) {
        setSettings({ ...DEFAULT_SITE_SETTINGS, ...(res.settings as Partial<SiteSettings>) });
      }
    } catch {}
  };

  useEffect(() => {
    loadSettings();

    const unsubscribe = onTempleDataChange((col) => {
      if (!col || col === "settings") {
        loadSettings();
      }
    });

    return unsubscribe;
  }, []);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Mock form submission
    alert("உங்கள் செய்தி அனுப்பப்பட்டது. விரைவில் தொடர்பு கொள்வோம்.\nYour message has been sent. We will contact you soon.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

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
            தொடர்பு கொள்ள
          </h1>
          <h2 className="text-2xl md:text-3xl text-[#FFD700] mb-2">
            Contact Us
          </h2>
          <div className="w-24 h-1 bg-[#FFD700] mx-auto mt-4"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="bg-white p-8 rounded-lg shadow-lg border-t-4 border-[#8B0000] mb-6">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl text-[#8B0000] font-bold">கோவில் தகவல்</h3>
                  <p className="text-sm text-[#8B0000] font-semibold">பதிவு இலக்கம்: {settings.regNumber || "HA/05/JA/648"}</p>
                </div>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#FFD700] rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-6 h-6 text-[#8B0000]" />
                  </div>
                  <div>
                    <h4 className="text-lg text-[#8B0000] font-bold mb-1">முகவரி (Address)</h4>
                    <p className="text-gray-700">
                      ஈழவாரியம்பதியுறை அருள்மிகு ஸ்ரீ மீனாட்சி அம்மன் தேவஸ்தானம்<br />
                      சங்கத்தானை, சாவகச்சேரி<br />
                      யாழ்ப்பாணம், இலங்கை
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#FFD700] rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-6 h-6 text-[#8B0000]" />
                  </div>
                  <div>
                    <h4 className="text-lg text-[#8B0000] font-bold mb-1">பரிபாலன சபை தொடர்புகள் (Committee Contacts)</h4>
                    <div className="text-gray-700 space-y-1">
                      <p><span className="font-semibold text-[#8B0000]">தலைவர் (President):</span> <a href={`tel:${settings.phone1.replace(/\s+/g, '')}`} className="hover:underline font-medium">{settings.phone1}</a></p>
                      <p><span className="font-semibold text-[#8B0000]">செயலாளர் (Secretary):</span> <a href={`tel:${settings.phone2.replace(/\s+/g, '')}`} className="hover:underline font-medium">{settings.phone2}</a></p>
                      <p><span className="font-semibold text-[#8B0000]">பொருளாளர் (Treasurer):</span> <a href={`tel:${settings.phone3.replace(/\s+/g, '')}`} className="hover:underline font-medium">{settings.phone3}</a></p>
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#FFD700] rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-6 h-6 text-[#8B0000]" />
                  </div>
                  <div>
                    <h4 className="text-lg text-[#8B0000] font-bold mb-1">மின்னஞ்சல் (Email)</h4>
                    <p className="text-gray-700">
                      <a href={`mailto:${settings.email}`} className="hover:text-[#8B0000] underline font-medium">
                        {settings.email}
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#FFD700] rounded-full flex items-center justify-center flex-shrink-0">
                    <span className="text-[#8B0000] font-bold text-xl">🌐</span>
                  </div>
                  <div>
                    <h4 className="text-lg text-[#8B0000] font-bold mb-1">சமூக வலைத்தளங்கள் (Official Links)</h4>
                    <p className="text-gray-700 space-y-1">
                      <a
                        href="https://web.facebook.com/srimeenadchiamman1970/live_videos"
                        target="_blank"
                        rel="noreferrer"
                        className="block text-[#8B0000] hover:underline"
                      >
                        Facebook: fb.com/srimeenadchiamman1970 ↗
                      </a>
                      <a
                        href="https://www.youtube.com/@ammanmeenakshi-svk"
                        target="_blank"
                        rel="noreferrer"
                        className="block text-red-600 font-medium hover:underline"
                      >
                        YouTube: youtube.com/@ammanmeenakshi-svk ↗
                      </a>
                      <a
                        href="https://srimeenadchiamman.blogspot.com/"
                        target="_blank"
                        rel="noreferrer"
                        className="block text-[#8B0000] hover:underline"
                      >
                        Blog: srimeenadchiamman.blogspot.com ↗
                      </a>
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#FFD700] rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="w-6 h-6 text-[#8B0000]" />
                  </div>
                  <div>
                    <h4 className="text-lg text-[#8B0000] font-bold mb-1">நித்திய பூஜை நேரம் (Daily Pooja Timings)</h4>
                    <p className="text-gray-700">
                      காலை பூஜை: 7:30 AM – 8:30 AM வரை<br />
                      மதிய பூஜை: 11:00 AM – 12:00 PM வரை<br />
                      மாலை பூஜை: 5:00 PM – 6:00 PM வரை<br />
                      <span className="text-sm text-gray-600">தினமும் தவறாது நடைபெறும்</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Receipt & Donation Notice */}
              <div className="mt-6 p-4 bg-[#FFF8DC] rounded-lg border-2 border-[#FFD700]">
                <h4 className="font-bold text-[#8B0000] mb-2">காணிக்கை & பற்றுச்சீட்டு அறிவித்தல்:</h4>
                <p className="text-xs text-gray-700 leading-relaxed mb-2">
                  பூஜைகள், அபிஷேகங்கள், உற்சவங்கள், நேர்த்திக்கடன்கள் மற்றும் அன்பளிப்புக்கள் செய்கின்ற அடியார்கள் பரிபாலன சபையுடன் தொடர்பு கொண்டு அதற்கான பணத்தினைச் செலுத்தி பற்றுச்சீட்டினைப் (Receipt) பெற்றுக் கொள்ளுமாறு கேட்டுக்கொள்கின்றோம்.
                </p>
                <p className="text-xs font-semibold text-[#8B0000]">
                  * அர்ச்சனை சீட்டை பெற்று அர்ச்சனை செய்யவும். - ஆலய பரிபாலன சபையினர்
                </p>
              </div>
            </div>

            {/* Map */}
            <div className="bg-white p-4 rounded-lg shadow-lg border-4 border-[#FFD700]">
              <h3 className="text-xl text-[#8B0000] mb-4">வரைபடம் (Location Map)</h3>
              <div className="aspect-video bg-gray-200 rounded-lg overflow-hidden">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3933.4!2d80.15!3d9.65!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zOcKwMzknMDAuMCJOIDgwwrAwOScwMC4wIkU!5e0!3m2!1sen!2slk!4v1234567890"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Temple Location"
                ></iframe>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <div className="bg-white p-8 rounded-lg shadow-lg border-t-4 border-[#FFD700]">
              <h3 className="text-2xl text-[#8B0000] mb-6">
                செய்தி அனுப்புங்கள் (Send Message)
              </h3>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-gray-700 mb-2">
                    பெயர் (Name) <span className="text-red-600">*</span>
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000] transition-colors"
                    placeholder="உங்கள் பெயர்"
                  />
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="email" className="block text-gray-700 mb-2">
                      மின்னஞ்சல் (Email) <span className="text-red-600">*</span>
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000] transition-colors"
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-gray-700 mb-2">
                      தொலைபேசி (Phone)
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000] transition-colors"
                      placeholder="+94 XXX XXX XXX"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-gray-700 mb-2">
                    தலைப்பு (Subject) <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000] transition-colors"
                  >
                    <option value="">தேர்ந்தெடுக்கவும் (Select)</option>
                    <option value="general">பொதுவான விசாரணை (General Inquiry)</option>
                    <option value="pooja">சிறப்பு பூசை முன்பதிவு (Special Pooja Booking)</option>
                    <option value="festival">திருவிழா தகவல் (Festival Information)</option>
                    <option value="donation">நன்கொடை (Donation)</option>
                    <option value="other">வேறு (Other)</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="message" className="block text-gray-700 mb-2">
                    செய்தி (Message) <span className="text-red-600">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={6}
                    className="w-full px-4 py-3 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000] transition-colors resize-none"
                    placeholder="உங்கள் செய்தியை இங்கே எழுதுங்கள்..."
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#8B0000] text-[#FFD700] py-4 rounded-lg hover:bg-[#660000] transition-all flex items-center justify-center gap-2 shadow-lg"
                >
                  <Send className="w-5 h-5" />
                  <span>செய்தி அனுப்பு (Send Message)</span>
                </button>
              </form>
            </div>

            {/* Additional Info */}
            <div className="mt-6 bg-gradient-to-r from-[#8B0000] to-[#660000] p-6 rounded-lg shadow-lg text-white">
              <h4 className="text-[#FFD700] text-lg mb-3">குறிப்பு (Note):</h4>
              <ul className="space-y-2 text-sm">
                <li>• நாங்கள் 24 மணி நேரத்திற்குள் பதில் அளிப்போம்</li>
                <li>• We will respond within 24 hours</li>
                <li>• அவசர விசாரணைகளுக்கு தொலைபேசி மூலம் தொடர்பு கொள்ளவும்</li>
                <li>• For urgent inquiries, please call us directly</li>
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
