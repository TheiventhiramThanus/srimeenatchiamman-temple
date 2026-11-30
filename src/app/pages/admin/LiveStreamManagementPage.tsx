import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { Radio, Plus, Edit, Trash2, X, Youtube } from "lucide-react";
import { livestreamsAPI } from "../../utils/api";
import { toast } from "sonner";

export function LiveStreamManagementPage() {
  const [streams, setStreams] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingStream, setEditingStream] = useState<any>(null);
  const [formData, setFormData] = useState({
    title: "",
    titleTamil: "",
    platform: "youtube",
    url: "",
    status: "inactive",
    description: "",
  });

  useEffect(() => {
    loadStreams();
  }, []);

  const loadStreams = async () => {
    try {
      const result = await livestreamsAPI.getAll();
      setStreams(result.streams || []);
    } catch (error: any) {
      console.error("Error loading streams:", error);
      toast.error("Failed to load streams");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const streamData = editingStream
        ? { ...formData, id: editingStream.id }
        : formData;
      
      await livestreamsAPI.save(streamData);
      toast.success(editingStream ? "Stream updated successfully!" : "Stream created successfully!");
      
      resetForm();
      await loadStreams();
    } catch (error: any) {
      console.error("Error saving stream:", error);
      toast.error(error.message || "Failed to save stream");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (stream: any) => {
    setEditingStream(stream);
    setFormData({
      title: stream.title || "",
      titleTamil: stream.titleTamil || "",
      platform: stream.platform || "youtube",
      url: stream.url || "",
      status: stream.status || "inactive",
      description: stream.description || "",
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this stream configuration?")) return;

    try {
      await livestreamsAPI.delete(id);
      toast.success("Stream deleted successfully!");
      await loadStreams();
    } catch (error: any) {
      console.error("Error deleting stream:", error);
      toast.error("Failed to delete stream");
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      titleTamil: "",
      platform: "youtube",
      url: "",
      status: "inactive",
      description: "",
    });
    setEditingStream(null);
    setShowForm(false);
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl text-[#8B0000] mb-2">Live Streaming Management</h1>
          <p className="text-gray-600">நேரடி ஒளிபரப்பு நிர்வாகம் - Manage live streaming settings</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-[#8B0000] text-[#FFD700] px-6 py-3 rounded-lg hover:bg-[#660000] transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Stream
        </button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-2xl w-full"
          >
            <div className="bg-gradient-to-r from-[#8B0000] to-[#660000] p-6 flex items-center justify-between">
              <h2 className="text-2xl text-[#FFD700]">
                {editingStream ? "Edit Stream" : "Add New Stream"}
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
                  <label className="block text-gray-700 mb-2">Stream Title (English)</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                    className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                    placeholder="e.g., Morning Pooja Live"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Stream Title (Tamil)</label>
                  <input
                    type="text"
                    value={formData.titleTamil}
                    onChange={(e) => setFormData({ ...formData, titleTamil: e.target.value })}
                    required
                    className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                    placeholder="எ.கா., காலை பூசை நேரலை"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Description</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={2}
                  className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                  placeholder="Stream description (optional)"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Platform</label>
                  <select
                    value={formData.platform}
                    onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                  >
                    <option value="youtube">YouTube Live</option>
                    <option value="facebook">Facebook Live</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                  >
                    <option value="inactive">Inactive</option>
                    <option value="active">Active</option>
                    <option value="scheduled">Scheduled</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Stream URL / Embed Code</label>
                <textarea
                  value={formData.url}
                  onChange={(e) => setFormData({ ...formData, url: e.target.value })}
                  required
                  rows={3}
                  className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                  placeholder="YouTube: https://www.youtube.com/embed/VIDEO_ID or Facebook: https://www.facebook.com/..."
                />
                <p className="text-xs text-gray-500 mt-1">
                  For YouTube: Use embed URL format. For Facebook: Paste the video/live URL.
                </p>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-[#8B0000] text-[#FFD700] py-3 rounded-lg hover:bg-[#660000] transition-colors disabled:opacity-50"
                >
                  {loading ? "Saving..." : editingStream ? "Update Stream" : "Create Stream"}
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

      {/* Streams List */}
      <div className="grid md:grid-cols-2 gap-6">
        {loading && streams.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-500">Loading streams...</div>
        ) : streams.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-500">
            No live streams configured. Click "Add Stream" to configure your first stream.
          </div>
        ) : (
          streams.map((stream) => (
            <motion.div
              key={stream.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-[#FFD700]"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  {stream.platform === 'youtube' ? (
                    <Youtube className="w-8 h-8 text-red-600" />
                  ) : (
                    <Radio className="w-8 h-8 text-blue-600" />
                  )}
                  <div>
                    <h3 className="text-lg text-[#8B0000]">{stream.title}</h3>
                    <p className="text-sm text-gray-600">{stream.titleTamil}</p>
                  </div>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs ${
                  stream.status === 'active' ? 'bg-green-100 text-green-700' :
                  stream.status === 'scheduled' ? 'bg-blue-100 text-blue-700' :
                  'bg-gray-100 text-gray-700'
                }`}>
                  {stream.status}
                </span>
              </div>
              
              {stream.description && (
                <p className="text-sm text-gray-600 mb-4">{stream.description}</p>
              )}
              
              <div className="mb-4 p-3 bg-[#FFF8DC] rounded text-sm text-gray-700 break-all">
                <strong>URL:</strong> {stream.url.substring(0, 50)}...
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(stream)}
                  className="flex-1 flex items-center justify-center gap-2 p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                >
                  <Edit className="w-4 h-4" />
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(stream.id)}
                  className="flex-1 flex items-center justify-center gap-2 p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                  Delete
                </button>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Info Box */}
      <div className="mt-6 p-6 bg-blue-50 border-2 border-blue-200 rounded-lg">
        <h3 className="text-lg text-[#8B0000] mb-2">📺 Live Streaming Setup Guide</h3>
        <ul className="space-y-2 text-sm text-gray-700">
          <li><strong>YouTube Live:</strong> Go to YouTube Studio → Create → Go Live → Copy the embed URL</li>
          <li><strong>Facebook Live:</strong> Start a live video on your Facebook page → Copy the video URL</li>
          <li>Set status to "Active" when you want the stream to appear on the website</li>
          <li>The configured streams will be displayed on the Live Streaming page for visitors</li>
        </ul>
      </div>
    </div>
  );
}
