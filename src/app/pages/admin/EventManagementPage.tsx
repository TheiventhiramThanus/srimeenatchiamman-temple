import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { Calendar, Plus, Edit, Trash2, X } from "lucide-react";
import { eventsAPI } from "../../utils/api";
import { toast } from "sonner";

export function EventManagementPage() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingEvent, setEditingEvent] = useState<any>(null);
  const [formData, setFormData] = useState({
    title: "",
    titleTamil: "",
    description: "",
    descriptionTamil: "",
    date: "",
    time: "",
    location: "",
    locationTamil: "",
    category: "festival",
    status: "upcoming",
  });

  useEffect(() => {
    loadEvents();
  }, []);

  const loadEvents = async () => {
    try {
      const result = await eventsAPI.getAll();
      setEvents(result.events || []);
    } catch (error: any) {
      console.error("Error loading events:", error);
      toast.error("Failed to load events");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (editingEvent) {
        await eventsAPI.update(editingEvent.id, formData);
        toast.success("Event updated successfully!");
      } else {
        await eventsAPI.create(formData);
        toast.success("Event created successfully!");
      }
      
      resetForm();
      await loadEvents();
    } catch (error: any) {
      console.error("Error saving event:", error);
      toast.error(error.message || "Failed to save event");
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (event: any) => {
    setEditingEvent(event);
    setFormData({
      title: event.title || "",
      titleTamil: event.titleTamil || "",
      description: event.description || "",
      descriptionTamil: event.descriptionTamil || "",
      date: event.date || "",
      time: event.time || "",
      location: event.location || "",
      locationTamil: event.locationTamil || "",
      category: event.category || "festival",
      status: event.status || "upcoming",
    });
    setShowForm(true);
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this event?")) return;

    try {
      await eventsAPI.delete(id);
      toast.success("Event deleted successfully!");
      await loadEvents();
    } catch (error: any) {
      console.error("Error deleting event:", error);
      toast.error("Failed to delete event");
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      titleTamil: "",
      description: "",
      descriptionTamil: "",
      date: "",
      time: "",
      location: "",
      locationTamil: "",
      category: "festival",
      status: "upcoming",
    });
    setEditingEvent(null);
    setShowForm(false);
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl text-[#8B0000] mb-2">Event Management</h1>
          <p className="text-gray-600">நிகழ்வு நிர்வாகம் - Manage temple events and festivals</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-[#8B0000] text-[#FFD700] px-6 py-3 rounded-lg hover:bg-[#660000] transition-colors"
        >
          <Plus className="w-5 h-5" />
          Add Event
        </button>
      </div>

      {/* Event Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
          >
            <div className="bg-gradient-to-r from-[#8B0000] to-[#660000] p-6 flex items-center justify-between">
              <h2 className="text-2xl text-[#FFD700]">
                {editingEvent ? "Edit Event" : "Add New Event"}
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
                  <label className="block text-gray-700 mb-2">Event Title (English)</label>
                  <input
                    type="text"
                    value={formData.title}
                    onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                    required
                    className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Event Title (Tamil)</label>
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
                <label className="block text-gray-700 mb-2">Description (English)</label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  required
                  rows={3}
                  className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Description (Tamil)</label>
                <textarea
                  value={formData.descriptionTamil}
                  onChange={(e) => setFormData({ ...formData, descriptionTamil: e.target.value })}
                  required
                  rows={3}
                  className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                />
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Date</label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                    required
                    className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                  />
                </div>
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
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Location (English)</label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                    required
                    className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Location (Tamil)</label>
                  <input
                    type="text"
                    value={formData.locationTamil}
                    onChange={(e) => setFormData({ ...formData, locationTamil: e.target.value })}
                    required
                    className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                  />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 mb-2">Category</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                  >
                    <option value="festival">Festival</option>
                    <option value="special_pooja">Special Pooja</option>
                    <option value="ceremony">Ceremony</option>
                    <option value="celebration">Celebration</option>
                  </select>
                </div>
                <div>
                  <label className="block text-gray-700 mb-2">Status</label>
                  <select
                    value={formData.status}
                    onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                    className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                  >
                    <option value="upcoming">Upcoming</option>
                    <option value="ongoing">Ongoing</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-[#8B0000] text-[#FFD700] py-3 rounded-lg hover:bg-[#660000] transition-colors disabled:opacity-50"
                >
                  {loading ? "Saving..." : editingEvent ? "Update Event" : "Create Event"}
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

      {/* Events List */}
      <div className="grid gap-4">
        {loading && events.length === 0 ? (
          <div className="text-center py-12 text-gray-500">Loading events...</div>
        ) : events.length === 0 ? (
          <div className="text-center py-12 text-gray-500">
            No events found. Click "Add Event" to create your first event.
          </div>
        ) : (
          events.map((event) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white p-6 rounded-lg shadow-lg border-l-4 border-[#FFD700]"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <Calendar className="w-6 h-6 text-[#8B0000]" />
                    <h3 className="text-xl text-[#8B0000]">{event.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs ${
                      event.status === 'upcoming' ? 'bg-blue-100 text-blue-700' :
                      event.status === 'ongoing' ? 'bg-green-100 text-green-700' :
                      event.status === 'completed' ? 'bg-gray-100 text-gray-700' :
                      'bg-red-100 text-red-700'
                    }`}>
                      {event.status}
                    </span>
                  </div>
                  <p className="text-gray-600 mb-1">{event.titleTamil}</p>
                  <p className="text-gray-700 mb-2">{event.description}</p>
                  <div className="flex flex-wrap gap-4 text-sm text-gray-600">
                    <span>📅 {event.date}</span>
                    <span>🕐 {event.time}</span>
                    <span>📍 {event.location}</span>
                    <span className="px-2 py-1 bg-[#FFF8DC] rounded">{event.category}</span>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => handleEdit(event)}
                    className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                  >
                    <Edit className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDelete(event.id)}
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
