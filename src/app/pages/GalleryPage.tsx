import { motion } from "motion/react";
import { useState, useEffect } from "react";
import { X, ZoomIn, Sparkles, Image as ImageIcon } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { galleryAPI, onTempleDataChange } from "../utils/api";

interface GalleryImage {
  id: string;
  url: string;
  title: string;
  category: string;
  createdAt?: string;
}

const DEFAULT_STATIC_IMAGES: GalleryImage[] = [
  {
    id: "w0",
    url: "/temple-images/temple-hero-amman.jpg",
    title: "ஸ்ரீ மீனாட்சி அம்பாள் வெள்ளி சிம்மாசன பவனி & வண்ணமயமான இராஜகோபுரம்",
    category: "festival",
  },
  {
    id: "w1",
    url: "/temple-images/temple-5.jpeg",
    title: "வண்ணமயமான இராஜகோபுரம் & தேவஸ்தான நுழைவாயில் வழிபாடு",
    category: "architecture",
  },
  {
    id: "w2",
    url: "/temple-images/temple-2.jpeg",
    title: "ஸ்ரீ மீனாட்சி அம்பாள் வசந்தமண்டப பட்டு அலங்கார தரிசனம்",
    category: "deity",
  },
  {
    id: "w3",
    url: "/temple-images/temple-3.jpeg",
    title: "ஒளிரும் இராஜகோபுரம், தேர்த்திருவிழா இரதோற்சவம் & பக்தர்கள்",
    category: "festival",
  },
  {
    id: "w4",
    url: "/temple-images/temple-1.jpeg",
    title: "அம்பாள் இரவு மலர் சப்பரத் திருவிழா பவனி",
    category: "festival",
  },
  {
    id: "w5",
    url: "/temple-images/temple-4.jpeg",
    title: "அம்பாள் பொன்மயமான தீப வளைவு அலங்காரக் காட்சி",
    category: "deity",
  },
];

export function GalleryPage() {
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>(DEFAULT_STATIC_IMAGES);
  const [selectedImage, setSelectedImage] = useState<GalleryImage | null>(null);
  const [filter, setFilter] = useState<string>("all");
  const [loading, setLoading] = useState<boolean>(true);

  const loadGallery = async () => {
    try {
      const res = await galleryAPI.getAll();
      if (res.images && res.images.length > 0) {
        const formatted: GalleryImage[] = res.images.map((img: any, idx: number) => ({
          id: img.id || `img-${idx}`,
          url: img.imageUrl || img.path || img.url || "",
          title: img.captionTamil || img.caption || img.title || "ஸ்ரீ மீனாட்சி அம்மன் ஆலயம்",
          category: img.category || "festival",
          createdAt: img.createdAt,
        })).filter((img) => Boolean(img.url));

        // Merge: uploaded / admin images first, followed by default photos (avoiding duplicates)
        const urls = new Set(formatted.map(f => f.url));
        const combined = [...formatted];
        for (const def of DEFAULT_STATIC_IMAGES) {
          if (!urls.has(def.url)) {
            combined.push(def);
          }
        }
        setGalleryImages(combined);
      } else {
        setGalleryImages(DEFAULT_STATIC_IMAGES);
      }
    } catch {
      setGalleryImages(DEFAULT_STATIC_IMAGES);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGallery();

    // Live reactive listener: updates instantly whenever admin adds or deletes in dashboard!
    const unsubscribe = onTempleDataChange((col) => {
      if (!col || col === "gallery") {
        loadGallery();
      }
    });

    return unsubscribe;
  }, []);

  const categories = [
    { id: "all", label: "All", tamil: "அனைத்தும்" },
    { id: "festival", label: "Festivals", tamil: "திருவிழா" },
    { id: "deity", label: "Deity", tamil: "தெய்வம்" },
    { id: "architecture", label: "Architecture", tamil: "கட்டிடம்" },
    { id: "rituals", label: "Rituals / Pooja", tamil: "வழிபாடு / பூஜை" },
    { id: "temple", label: "Temple", tamil: "ஆலயம்" },
  ];

  const filteredImages =
    filter === "all"
      ? galleryImages
      : galleryImages.filter((img) => img.category === filter);

  return (
    <div className="min-h-screen bg-[#FFF8DC] py-16">
      <div className="container mx-auto px-4">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-[#8B0000]/10 text-[#8B0000] px-4 py-1.5 rounded-full text-xs md:text-sm font-semibold mb-3 border border-[#8B0000]/20">
            <Sparkles className="w-4 h-4 text-[#FFD700]" />
            <span>புனிதத் திருத்தலப் புகைப்படத் தொகுப்பு</span>
          </div>
          <h1 className="text-4xl md:text-5xl text-[#8B0000] font-black mb-3">
            படத்தொகுப்பு
          </h1>
          <h2 className="text-xl md:text-2xl text-amber-800 font-bold mb-2">
            Temple Photo Gallery
          </h2>
          <div className="w-24 h-1 bg-[#FFD700] mx-auto mt-4"></div>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-wrap justify-center gap-2.5 sm:gap-3 mb-10"
        >
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setFilter(cat.id)}
              className={`px-5 py-2.5 rounded-xl transition-all font-semibold text-xs sm:text-sm cursor-pointer ${
                filter === cat.id
                  ? "bg-[#8B0000] text-[#FFD700] shadow-lg scale-105 border-2 border-[#FFD700]"
                  : "bg-white text-[#8B0000] hover:bg-[#FFF8DC] border-2 border-[#FFD700]/70"
              }`}
            >
              <span className="block font-bold">{cat.tamil}</span>
              <span className="text-[11px] opacity-80">{cat.label}</span>
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {filteredImages.map((image, index) => (
            <motion.div
              key={image.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: Math.min(index * 0.05, 0.4) }}
              className="group relative aspect-square overflow-hidden rounded-2xl shadow-lg border-4 border-[#FFD700] hover:border-[#8B0000] transition-all cursor-pointer bg-white"
              onClick={() => setSelectedImage(image)}
            >
              <ImageWithFallback
                src={image.url}
                alt={image.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#8B0000]/95 via-[#8B0000]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-5 text-white">
                <span className="inline-block bg-[#FFD700] text-[#8B0000] text-[10px] font-black uppercase px-2.5 py-0.5 rounded-full mb-2 w-max">
                  {image.category}
                </span>
                <h3 className="text-sm sm:text-base font-bold line-clamp-2 drop-shadow">
                  {image.title}
                </h3>
                <div className="flex items-center gap-1.5 mt-2 text-[#FFD700] text-xs font-semibold">
                  <ZoomIn className="w-4 h-4" />
                  <span>பெரிதாக்க கிளிக் செய்க</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox / Image Modal */}
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-4 right-4 w-11 h-11 bg-[#FFD700] text-[#8B0000] rounded-full flex items-center justify-center hover:bg-[#FFC700] transition-colors z-10 cursor-pointer shadow-xl font-bold"
            >
              <X className="w-6 h-6" />
            </button>
            <motion.div
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              className="max-w-4xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="border-4 sm:border-8 border-[#FFD700] rounded-2xl overflow-hidden bg-black shadow-2xl max-h-[80vh] flex items-center justify-center">
                <ImageWithFallback
                  src={selectedImage.url}
                  alt={selectedImage.title}
                  className="max-h-[75vh] w-auto max-w-full object-contain"
                />
              </div>
              <div className="text-center mt-4 px-2">
                <h3 className="text-lg sm:text-2xl font-bold text-[#FFD700]">
                  {selectedImage.title}
                </h3>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
