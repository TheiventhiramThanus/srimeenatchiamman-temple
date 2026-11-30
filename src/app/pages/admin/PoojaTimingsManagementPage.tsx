import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { Clock, Plus, Edit, Trash2, X } from "lucide-react";
import { poojaTimingsAPI } from "../../utils/api";
import { toast } from "sonner";

export function PoojaTimingsManagementPage() {
  const [timings, setTimings] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTiming, setEditingTiming] = useState<any>(null);
  const [formData, setFormData] = useState({
    name: "",
    nameTamil: "",
    time: "",
    description: "",
    descriptionTamil: "",
    day: "daily",
    active: true,
  });

  useEffect(() => {
    loadTimings();
  }, []);

  const loadTimings = async () => {
    try {
      const result = await poojaTimingsAPI.getAll();
      setTimings(result.timings || []);
    } catch (error: any) {
      console.error("Error loading pooja timings:", error);
      toast.error("Failed to load pooja timings");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingTiming) {
        await poojaTimingsAPI.update(editingTiming.id, formData);
        toast.success("Pooja timing updated successfully!");
      } else {
        await poojaTimingsAPI.create(formData);
        toast.success("Pooja timing created successfully!");
      }
      
      resetForm();
      await loadTimings();
    } catch (error: any) {
      console.error("Error saving pooja timing:", error);
      toast.error(error.message || "Failed to save pooja timing");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (timing: any) => {
    setEditingTiming(timing);
    setFormData({
      name: timing.name || "",
      nameTamil: timing.nameTamil || "",
      time: timing.time || "",
      description: timing.description || "",
      descriptionTamil: timing.descriptionTamil || "",
      day: timing.day || "daily",
      active: timing.active !== false,
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this pooja timing?")) return;

    try {
      await poojaTimingsAPI.delete(id);
      toast.success("Pooja timing deleted successfully!");
      await loadTimings();
    } catch (error: any) {
      console.error("Error deleting pooja timing:", error);
      toast.error("Failed to delete pooja timing");
    }
  };

  const resetForm = () => {
    setFormData({
      name: "",
      nameTamil: "",
      time: "",
      description: "",
      descriptionTamil: "",
      day: "daily",
      active: true,
    });
    setEditingTiming(null);
    setShowForm(false);
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl text-[#8B0000] mb-2">Pooja Timings Management</h1>
          <p className="text-gray-600">பூஜை நேரம் நிர்வாகம் - Manage daily pooja schedules</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-[#8B0000] text-[#FFD700] px-6 py-3 rounded-lg hover:bg-[#660000] transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Pooja Timing
        </button>
      </div>

      {/* Pooja Timing Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="bg-gradient-to-r from-[#8B0000] to-[#660000] p-6 flex items-center justify-between">
              <h2 className="text-2xl text-[#FFD700]">
                {editingTiming ? "Edit Pooja Timing" : "Add New Pooja Timing"}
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
                  <label className="block text-gray-700 mb-2">Pooja Name (English)</label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    placeholder="e.g., Morning Prayer"
                    className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Pooja Name (Tamil)</label>
                  <input
                    type="text"
                    value={formData.nameTamil}
                    onChange={(e) => setFormData({ ...formData, nameTamil: e.target.value })}
                    required
                    placeholder="e.g., காலை பூஜை"
                    className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Time</label>
                  <input
                    type="time"
                    value={formData.time}
                    onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                    required
                    className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Day</label>
                  <select
                    value={formData.day}
                    onChange={(e) => setFormData({ ...formData, day: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                  >
                    <option value="daily">Daily</option>
                    <option value="monday">Monday</option>
                    <option value="tuesday">Tuesday</option>
                    <option value="wednesday">Wednesday</option>
                    <option value="thursday">Thursday</option>
                    <option value="friday">Friday</option>
                    <option value="saturday">Saturday</option>
                    <option value="sunday">Sunday</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Description (English)</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  rows={2}
                  placeholder="Brief description of the pooja"
                  className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Description (Tamil)</label>
                <textarea
                  value={formData.descriptionTamil}
                  onChange={(e) => setFormData({ ...formData, descriptionTamil: e.target.value })}
                  rows={2}
                  placeholder="பூஜை பற்றிய சுருக்கமான விளக்கம்"
                  className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                />
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  id="active"
                  checked={formData.active}
                  onChange={(e) => setFormData({ ...formData, active: e.target.checked })}
                  className="w-5 h-5 accent-[#8B0000]"
                />
                <label htmlFor="active" className="text-gray-700">
                  Active (Display on public schedule)
                </label>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-[#8B0000] text-[#FFD700] py-3 rounded-lg hover:bg-[#660000] transition-colors disabled:opacity-50"
                >
                  {loading ? "Saving..." : editingTiming ? "Update Timing" : "Create Timing"}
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

      {/* Timings List */}
      <div className="grid gap-4">
        {loading && timings.length === 0 ? (
          <div className="text-center py-12 text-gray-500">Loading pooja timings...</div>
        ) : timings.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No pooja timings found. Click "Add Pooja Timing" to create your first schedule.
          </div>
        ) : (
          timings.map((timing) => (
            <motion.div
              key={timing.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-[#FFD700]"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Clock className="w-6 h-6 text-[#8B0000]" />
                    <h3 className="text-xl text-[#8B0000]">{timing.name}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      timing.active ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {timing.active ? 'Active' : 'Inactive'}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-2">{timing.nameTamil}</p>
                  {timing.description && (
                    <p className="text-gray-700 mb-2 text-sm">{timing.description}</p>
                  )}
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <span>🕐 {timing.time}</span>
                    <span className="px-2 py-1 bg-[#FFF8DC] rounded capitalize">{timing.day}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(timing)}
                    className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                  >
                    <Edit className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(timing.id)}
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
