import { motion } from "motion/react";
import { Bell, Calendar, AlertCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { announcementsAPI, onTempleDataChange } from "../utils/api";
import { DEFAULT_ANNOUNCEMENTS } from "../data/defaultTempleData";

interface Announcement {
  id: string;
  titleTamil: string;
  titleEnglish?: string;
  title?: string;
  content: string;
  contentTamil?: string;
  date?: string;
  priority: "normal" | "urgent";
  validUntil?: string;
}

export function AnnouncementsPage() {
  const [announcements, setAnnouncements] = useState<Announcement[]>(DEFAULT_ANNOUNCEMENTS);

  const loadAnnouncements = () => {
    announcementsAPI
      .getAll()
      .then((res) => {
        if (res.announcements && res.announcements.length > 0) {
          setAnnouncements(
            (res.announcements as any[]).map((a) => ({
              ...a,
              titleEnglish: a.titleEnglish || a.title || "",
              content: a.contentTamil || a.content || "",
              priority: a.priority === "urgent" ? "urgent" : "normal",
              date: a.date || (a.createdAt ? String(a.createdAt).slice(0, 10) : ""),
              validUntil: a.validUntil || "",
            })),
          );
        }
      })
      .catch(() => {
        // Fallback to default announcements if offline or unconfigured
      });
  };

  useEffect(() => {
    loadAnnouncements();

    const unsubscribe = onTempleDataChange((col) => {
      if (!col || col === "announcements") {
        loadAnnouncements();
      }
    });

    return unsubscribe;
  }, []);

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
            அறிவிப்புகள்
          </h1>
          <h2 className="text-2xl md:text-3xl text-[#FFD700] mb-2">
            Announcements
          </h2>
          <div className="w-24 h-1 bg-[#FFD700] mx-auto mt-4"></div>
        </motion.div>

        {/* Announcements List */}
        <div className="max-w-4xl mx-auto space-y-6">
          {announcements.map((announcement, index) => (
            <motion.div
              key={announcement.id}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-white rounded-lg shadow-lg overflow-hidden ${
                announcement.priority === "urgent"
                  ? "border-l-8 border-red-600"
                  : "border-l-8 border-[#FFD700]"
              }`}
            >
              {/* Announcement Header */}
              <div
                className={`p-6 ${
                  announcement.priority === "urgent"
                    ? "bg-gradient-to-r from-red-50 to-orange-50"
                    : "bg-gradient-to-r from-[#FFF8DC] to-white"
                }`}
              >
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0 ${
                      announcement.priority === "urgent"
                        ? "bg-red-600"
                        : "bg-[#FFD700]"
                    }`}
                  >
                    {announcement.priority === "urgent" ? (
                      <AlertCircle className="w-6 h-6 text-white" />
                    ) : (
                      <Bell className="w-6 h-6 text-[#8B0000]" />
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <div>
                        <h3 className="text-xl text-[#8B0000]">
                          {announcement.titleTamil}
                        </h3>
                        <p className="text-gray-700">{announcement.titleEnglish}</p>
                      </div>
                      {announcement.priority === "urgent" && (
                        <span className="bg-red-600 text-white px-3 py-1 rounded-full text-xs whitespace-nowrap">
                          முக்கியம் (Urgent)
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mt-2">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4 text-[#FFD700]" />
                        <span>Posted: {announcement.date}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Calendar className="w-4 h-4 text-[#FFD700]" />
                        <span>Valid until: {announcement.validUntil}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Announcement Content */}
              <div className="p-6">
                <p className="text-gray-700 leading-relaxed">{announcement.content}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Notice Board Style Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 max-w-4xl mx-auto"
        >
          <div className="bg-gradient-to-r from-[#8B0000] to-[#660000] p-8 rounded-lg shadow-2xl text-white">
            <h3 className="text-2xl text-[#FFD700] mb-6 flex items-center gap-3">
              <Bell className="w-7 h-7" />
              முக்கிய குறிப்புகள் (Important Notes)
            </h3>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <span className="text-[#FFD700] text-xl">•</span>
                <span>கோவில் ஆடை முறை கட்டாயம் பின்பற்றப்பட வேண்டும்</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#FFD700] text-xl">•</span>
                <span>திருவிழா நாட்களில் கோவில் நேரங்கள் மாறுபடலாம்</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#FFD700] text-xl">•</span>
                <span>Temple dress code must be followed</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#FFD700] text-xl">•</span>
                <span>Temple timings may vary during festival days</span>
              </li>
              <li className="flex items-start gap-3">
                <span className="text-[#FFD700] text-xl">•</span>
                <span>For special poojas, please contact temple office</span>
              </li>
            </ul>
          </div>
        </motion.div>

        {/* Contact for Updates */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-8 text-center max-w-2xl mx-auto bg-[#FFF8DC] p-6 rounded-lg border-2 border-[#FFD700]"
        >
          <p className="text-gray-700 mb-2">
            அறிவிப்புகள் மற்றும் செய்திகளுக்கு:
          </p>
          <p className="text-[#8B0000]">
            தொலைபேசி: +94 21 222 2222 | மின்னஞ்சல்: info@meenakshitemple.lk
          </p>
        </motion.div>
      </div>
    </div>
  );
}
