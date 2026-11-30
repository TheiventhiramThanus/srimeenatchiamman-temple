import { motion } from "motion/react";
import { useState } from "react";
import { useNavigate } from "react-router";
import { Lock, User, Eye, EyeOff, Mail } from "lucide-react";
import { authAPI } from "../../utils/api";
import { toast } from "sonner";

export function AdminSignupPage() {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      toast.error("Passwords do not match!");
      return;
    }

    if (formData.password.length < 6) {
      toast.error("Password must be at least 6 characters!");
      return;
    }

    setLoading(true);
    
    try {
      await authAPI.signup(formData.email, formData.password, formData.name);
      toast.success("Account created successfully! Please login.");
      navigate("/admin");
    } catch (error: any) {
      console.error("Signup error:", error);
      toast.error(error.message || "Signup failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#8B0000] via-[#660000] to-[#8B0000] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-[url('https://scontent.fcmb3-3.fna.fbcdn.net/v/t39.30808-6/740521859_1339111491729883_2405401640225065021_n.jpg?stp=dst-jpg_tt6&cstp=mx2048x1462&ctp=s2048x1462&_nc_cat=105&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=cc71e4&_nc_ohc=SkMcgqv2Rh8Q7kNvwG-Kc-d&_nc_oc=AdqxLjDTZ3jZBxTZYGT3xD4fRcpZM3qj5zhcCy62FsZcbuOM8-FmOZAwEOw6eayMWidAKGU5YidP0AKgXilO5fvD&_nc_zt=23&_nc_ht=scontent.fcmb3-3.fna&_nc_gid=LOmqaVlKy4WOqWL3FV1YdQ&_nc_ss=79389&oh=00_AQTWtgpfp3GWDU0k06rhKC5srHgmMPRTolAWXOUCgzz21A&oe=6B0C657D')] bg-cover bg-center opacity-10"></div>
      
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="relative w-full max-w-md"
      >
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border-8 border-[#FFD700]">
          {/* Header */}
          <div className="bg-gradient-to-r from-[#8B0000] to-[#660000] p-8 text-center">
            <div className="w-20 h-20 bg-[#FFD700] rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-[#8B0000] text-3xl">ஓம்</span>
            </div>
            <h1 className="text-2xl text-[#FFD700] mb-2">
              பதிவு செய்யுங்கள்
            </h1>
            <p className="text-white">Create Admin Account</p>
          </div>

          {/* Signup Form */}
          <div className="p-8">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-gray-700 mb-2">
                  பெயர் (Name)
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                    className="w-full pl-12 pr-4 py-3 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000] transition-colors"
                    placeholder="Enter your name"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-gray-700 mb-2">
                  மின்னஞ்சல் (Email)
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    id="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                    className="w-full pl-12 pr-4 py-3 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000] transition-colors"
                    placeholder="Enter your email"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="block text-gray-700 mb-2">
                  கடவுச்சொல் (Password)
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                    minLength={6}
                    className="w-full pl-12 pr-12 py-3 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000] transition-colors"
                    placeholder="Enter password (min 6 characters)"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <div>
                <label htmlFor="confirmPassword" className="block text-gray-700 mb-2">
                  உறுதிப்படுத்து (Confirm Password)
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? "text" : "password"}
                    id="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    required
                    className="w-full pl-12 pr-4 py-3 border-2 border-[#FFD700] rounded-lg focus:outline-none focus:border-[#8B0000] transition-colors"
                    placeholder="Confirm your password"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-[#8B0000] to-[#660000] text-[#FFD700] py-4 rounded-lg hover:from-[#660000] hover:to-[#8B0000] transition-all shadow-lg disabled:opacity-50"
              >
                {loading ? "Creating Account..." : "பதிவு செய் (Sign Up)"}
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                Already have an account?{" "}
                <a href="/admin" className="text-[#8B0000] hover:text-[#660000] font-semibold">
                  Login here
                </a>
              </p>
            </div>
          </div>

          {/* Footer */}
          <div className="bg-[#FFF8DC] p-4 text-center border-t-2 border-[#FFD700]">
            <a
              href="/"
              className="text-[#8B0000] hover:text-[#660000] text-sm"
            >
              ← வீட்டுக்கு திரும்பு (Back to Home)
            </a>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
