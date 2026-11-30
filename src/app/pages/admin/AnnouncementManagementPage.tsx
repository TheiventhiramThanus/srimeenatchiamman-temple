import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { Bell, Plus, Edit, Trash2, X } from "lucide-react";
import { announcementsAPI } from "../../utils/api";
import { toast } from "sonner";

export function AnnouncementManagementPage() {
  const [announcements, setAnnouncements] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingAnnouncement, setEditingAnnouncement] = useState<any>(null);
  const [formData, setFormData] = useState({
    title: "",
    titleTamil: "",
    content: "",
    contentTamil: "",
    priority: "normal",
    category: "general",
  });

  useEffect(() => {
    loadAnnouncements();
  }, []);

  const loadAnnouncements = async () => {
    try {
      const result = await announcementsAPI.getAll();
      setAnnouncements(result.announcements || []);
    } catch (error: any) {
      console.error("Error loading announcements:", error);
      toast.error("Failed to load announcements");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingAnnouncement) {
        await announcementsAPI.update(editingAnnouncement.id, formData);
        toast.success("Announcement updated successfully!");
      } else {
        await announcementsAPI.create(formData);
        toast.success("Announcement created successfully!");
      }
      
      resetForm();
      await loadAnnouncements();
    } catch (error: any) {
      console.error("Error saving announcement:", error);
      toast.error(error.message || "Failed to save announcement");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (announcement: any) => {
    setEditingAnnouncement(announcement);
    setFormData({
      title: announcement.title || "",
      titleTamil: announcement.titleTamil || "",
      content: announcement.content || "",
      contentTamil: announcement.contentTamil || "",
      priority: announcement.priority || "normal",
      category: announcement.category || "general",
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this announcement?")) return;

    try {
      await announcementsAPI.delete(id);
      toast.success("Announcement deleted successfully!");
      await loadAnnouncements();
    } catch (error: any) {
      console.error("Error deleting announcement:", error);
      toast.error("Failed to delete announcement");
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      titleTamil: "",
      content: "",
      contentTamil: "",
      priority: "normal",
      category: "general",
    });
    setEditingAnnouncement(null);
    setShowForm(false);
  };

  const priorityColors = {
    low: "bg-blue-100 text-blue-700",
    normal: "bg-green-100 text-green-700",
    high: "bg-orange-100 text-orange-700",
    urgent: "bg-red-100 text-red-700",
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl text-[#8B0000] mb-2">Announcement Management</h1>
          <p className="text-gray-600">அறிவிப்புகள் நிர்வாகம் - Manage temple announcements</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-[#8B0000] text-[#FFD700] px-6 py-3 rounded-lg hover:bg-[#660000] transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Announcement
        </button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="bg-gradient-to-r from-[#8B0000] to-[#660000] p-6 flex items-center justify-between">
              <h2 className="text-2xl text-[#FFD700]">
                {editingAnnouncement ? "Edit Announcement" : "Add New Announcement"}
              </h2>
              <button
                onClick={resetForm}
                className="text-[#FFD700] hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Title (English)</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                    className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Title (Tamil)</label>
                  <input
                    type="text"
                    value={formData.titleTamil}
                    onChange={(e) => setFormData({ ...formData, titleTamil: e.target.value })}
                    required
                    className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Content (English)</label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  required
                  rows={4}
                  className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Content (Tamil)</label>
                <textarea
                  value={formData.contentTamil}
                  onChange={(e) => setFormData({ ...formData, contentTamil: e.target.value })}
                  required
                  rows={4}
                  className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Priority</label>
                  <select
                    value={formData.priority}
                    onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                  >
                    <option value="low">Low</option>
                    <option value="normal">Normal</option>
                    <option value="high">High</option>
                    <option value="urgent">Urgent</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                  >
                    <option value="general">General</option>
                    <option value="festival">Festival</option>
                    <option value="pooja">Pooja</option>
                    <option value="maintenance">Maintenance</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-[#8B0000] text-[#FFD700] py-3 rounded-lg hover:bg-[#660000] transition-colors disabled:opacity-50"
                >
                  {loading ? "Saving..." : editingAnnouncement ? "Update" : "Create"}
                </button>
                <button
                  type="button"
                  onClick={resetForm}
                  className="px-6 py-3 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* Announcements List */}
      <div className="grid gap-4">
        {loading && announcements.length === 0 ? (
          <div className="text-center py-12 text-gray-500">Loading announcements...</div>
        ) : announcements.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No announcements found. Click "Add Announcement" to create one.
          </div>
        ) : (
          announcements.map((announcement) => (
            <motion.div
              key={announcement.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-[#FFD700]"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Bell className="w-6 h-6 text-[#8B0000]" />
                    <h3 className="text-xl text-[#8B0000]">{announcement.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs ${priorityColors[announcement.priority as keyof typeof priorityColors]}`}>
                      {announcement.priority}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-2">{announcement.titleTamil}</p>
                  <p className="text-gray-700 mb-2">{announcement.content}</p>
                  <p className="text-gray-600 text-sm mb-2">{announcement.contentTamil}</p>
                  <div className="flex gap-4 text-sm text-gray-600">
                    <span className="px-2 py-1 bg-[#FFF8DC] rounded">{announcement.category}</span>
                    {announcement.createdAt && (
                      <span>Created: {new Date(announcement.createdAt).toLocaleString()}</span>
                    )}
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(announcement)}
                    className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                  >
                    <Edit className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(announcement.id)}
                    className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
