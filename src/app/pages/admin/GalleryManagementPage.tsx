import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { Images, Plus, Trash2, X, Upload } from "lucide-react";
import { galleryAPI } from "../../utils/api";
import { toast } from "sonner";

export function GalleryManagementPage() {
  const [images, setImages] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    caption: "",
    captionTamil: "",
    category: "festival",
    file: null as File | null,
  });
  const [previewUrl, setPreviewUrl] = useState<string>("");

  useEffect(() => {
    loadGallery();
  }, []);

  const loadGallery = async () => {
    try {
      const result = await galleryAPI.getAll();
      setImages(result.images || []);
    } catch (error: any) {
      console.error("Error loading gallery:", error);
      toast.error("Failed to load gallery");
    } finally {
      setLoading(false);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFormData({ ...formData, file });
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.file) {
      toast.error("Please select a file");
      return;
    }

    setUploading(true);

    try {
      await galleryAPI.upload(formData.file, formData.caption, formData.captionTamil, formData.category);
      toast.success("Image uploaded successfully!");
      resetForm();
      await loadGallery();
    } catch (error: any) {
      console.error("Error uploading image:", error);
      toast.error(error.message || "Failed to upload image");
    } finally {
      setUploading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this image?")) return;

    try {
      await galleryAPI.delete(id);
      toast.success("Image deleted successfully!");
      await loadGallery();
    } catch (error: any) {
      console.error("Error deleting image:", error);
      toast.error("Failed to delete image");
    }
  };

  const resetForm = () => {
    setFormData({
      caption: "",
      captionTamil: "",
      category: "festival",
      file: null,
    });
    setPreviewUrl("");
    setShowForm(false);
  };

  return (
    <div className="p-6">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-3xl text-[#8B0000] mb-2">Gallery Management</h1>
          <p className="text-gray-600">படத்தொகுப்பு நிர்வாகம் - Upload and manage temple gallery</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="flex items-center gap-2 bg-[#8B0000] text-[#FFD700] px-6 py-3 rounded-lg hover:bg-[#660000] transition-colors"
        >
          <Plus className="w-5 h-5" />
          Upload Image
        </button>
      </div>

      {/* Upload Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg shadow-xl max-w-lg w-full"
          >
            <div className="bg-gradient-to-r from-[#8B0000] to-[#660000] p-6 flex items-center justify-between">
              <h2 className="text-2xl text-[#FFD700]">Upload Gallery Image</h2>
              <button
                onClick={resetForm}
                className="text-[#FFD700] hover:text-white"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div>
                <label className="block text-gray-700 mb-2">Caption (English)</label>
                <input
                  type="text"
                  value={formData.caption}
                  onChange={(e) => setFormData({ ...formData, caption: e.target.value })}
                  required
                  className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                  placeholder="Enter image caption"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Caption (Tamil)</label>
                <input
                  type="text"
                  value={formData.captionTamil}
                  onChange={(e) => setFormData({ ...formData, captionTamil: e.target.value })}
                  required
                  className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                  placeholder="படத்தின் தலைப்பு"
                />
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Category</label>
                <select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  className="w-full px-4 py-2 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000]"
                >
                  <option value="festival">Festival</option>
                  <option value="pooja">Pooja</option>
                  <option value="temple">Temple</option>
                  <option value="deity">Deity</option>
                  <option value="event">Event</option>
                </select>
              </div>

              <div>
                <label className="block text-gray-700 mb-2">Upload Image</label>
                <div className="border-2 border-dashed border-[#FFD700] rounded-lg p-6">
                  {previewUrl ? (
                    <div className="space-y-4">
                      <img
                        src={previewUrl}
                        alt="Preview"
                        className="w-full h-64 object-cover rounded-lg"
                      />
                      <button
                        type="button"
                        onClick={() => {
                          setFormData({ ...formData, file: null });
                          setPreviewUrl("");
                        }}
                        className="w-full bg-gray-200 text-gray-700 py-2 rounded-lg hover:bg-gray-300 transition-colors"
                      >
                        Change Image
                      </button>
                    </div>
                  ) : (
                    <label className="cursor-pointer flex flex-col items-center gap-2">
                      <Upload className="w-12 h-12 text-[#8B0000]" />
                      <span className="text-gray-600">Click to upload image</span>
                      <span className="text-xs text-gray-500">PNG, JPG up to 10MB</span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleFileChange}
                        required
                        className="hidden"
                      />
                    </label>
                  )}
                </div>
              </div>

              <div className="flex gap-4 pt-4">
                <button
                  type="submit"
                  disabled={uploading}
                  className="flex-1 bg-[#8B0000] text-[#FFD700] py-3 rounded-lg hover:bg-[#660000] transition-colors disabled:opacity-50"
                >
                  {uploading ? "Uploading..." : "Upload Image"}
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

      {/* Gallery Grid */}
      <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
        {loading && images.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-500">Loading gallery...</div>
        ) : images.length === 0 ? (
          <div className="col-span-full text-center py-12 text-gray-500">
            No images found. Click "Upload Image" to add photos to the gallery.
          </div>
        ) : (
          images.map((image) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden border-2 border-[#FFD700]"
            >
              <div className="relative group">
                <img
                  src={image.imageUrl}
                  alt={image.caption}
                  className="w-full h-48 object-cover"
                />
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button
                    onClick={() => handleDelete(image.id)}
                    className="p-3 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>
              <div className="p-3">
                <p className="text-sm text-[#8B0000] mb-1">{image.caption}</p>
                <p className="text-xs text-gray-600 mb-2">{image.captionTamil}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span className="px-2 py-1 bg-[#FFF8DC] rounded">{image.category}</span>
                  <span>{new Date(image.uploadDate).toLocaleDateString()}</span>
                </div>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
}
