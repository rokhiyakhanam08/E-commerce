import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { Eye, EyeOff, Sparkles, ArrowRight, Chrome } from "lucide-react";

export function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => setLoading(false), 1500);
  };

  return (
    <div className="min-h-screen flex" style={{ background: "#06060f" }}>
      {/* Left panel — decorative */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&h=1000&fit=crop&auto=format"
            alt=""
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(6,6,15,0.9) 0%, rgba(124,58,237,0.3) 50%, rgba(6,6,15,0.8) 100%)" }} />
        </div>
        {/* Orbs */}
        <motion.div
          animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute top-1/4 left-1/4 w-64 h-64 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(124,58,237,0.5), transparent)", filter: "blur(40px)" }}
        />
        <motion.div
          animate={{ scale: [1, 0.85, 1], opacity: [0.2, 0.4, 0.2] }}
          transition={{ duration: 7, repeat: Infinity, delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-48 h-48 rounded-full"
          style={{ background: "radial-gradient(circle, rgba(6,182,212,0.5), transparent)", filter: "blur(40px)" }}
        />
        <div className="relative z-10 text-center px-12">
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #7c3aed, #06b6d4)" }}>
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", fontWeight: 700, color: "#f0f0ff" }}>viora</span>
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2.2rem", fontWeight: 700, color: "#f0f0ff", lineHeight: 1.2 }}>
            Luxury, Elevated.
            <br />
            Experience, Refined.
          </h2>
          <p className="mt-4" style={{ color: "rgba(240,240,255,0.45)", fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}>
            Join 120,000+ members who live the Viora difference.
          </p>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-10">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #7c3aed, #06b6d4)" }}>
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.35rem", fontWeight: 700, color: "#f0f0ff" }}>viora</span>
          </div>

          <h1 className="mb-2" style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700, color: "#f0f0ff" }}>
            Welcome back
          </h1>
          <p className="mb-8" style={{ color: "rgba(240,240,255,0.4)", fontFamily: "'DM Sans', sans-serif" }}>
            Sign in to access your curated world.
          </p>

          {/* Social login */}
          <div className="grid grid-cols-2 gap-3 mb-6">
            {[
              { label: "Google", icon: "G" },
              { label: "Apple", icon: "⌘" },
            ].map((s) => (
              <button
                key={s.label}
                className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm transition-all duration-200 hover:bg-white/[0.08]"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "rgba(240,240,255,0.7)",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              >
                <span style={{ fontWeight: 700 }}>{s.icon}</span> {s.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-3 mb-6">
            <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.08)" }} />
            <span style={{ color: "rgba(240,240,255,0.25)", fontFamily: "'DM Mono', monospace", fontSize: "0.7rem" }}>or continue with email</span>
            <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.08)" }} />
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block mb-1.5 text-sm" style={{ color: "rgba(240,240,255,0.6)", fontFamily: "'DM Sans', sans-serif" }}>
                Email address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                className="w-full px-4 py-3 rounded-xl outline-none text-sm transition-all duration-200 focus:border-purple-500"
                style={{
                  background: "rgba(255,255,255,0.04)",
                  border: "1px solid rgba(255,255,255,0.08)",
                  color: "#f0f0ff",
                  fontFamily: "'DM Sans', sans-serif",
                }}
              />
            </div>
            <div>
              <div className="flex items-center justify-between mb-1.5">
                <label className="text-sm" style={{ color: "rgba(240,240,255,0.6)", fontFamily: "'DM Sans', sans-serif" }}>
                  Password
                </label>
                <button type="button" className="text-xs hover:text-purple-400 transition-colors" style={{ color: "rgba(168,85,247,0.7)", fontFamily: "'DM Sans', sans-serif" }}>
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-4 py-3 pr-11 rounded-xl outline-none text-sm transition-all duration-200 focus:border-purple-500"
                  style={{
                    background: "rgba(255,255,255,0.04)",
                    border: "1px solid rgba(255,255,255,0.08)",
                    color: "#f0f0ff",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2"
                  style={{ color: "rgba(240,240,255,0.35)" }}
                >
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <motion.button
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-medium transition-all duration-200"
              style={{
                background: loading ? "rgba(124,58,237,0.5)" : "linear-gradient(135deg, #7c3aed, #a855f7)",
                fontFamily: "'DM Sans', sans-serif",
                boxShadow: "0 8px 24px rgba(124,58,237,0.3)",
              }}
            >
              {loading ? (
                <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }}>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full" />
                </motion.div>
              ) : (
                <>Sign In <ArrowRight className="w-4 h-4" /></>
              )}
            </motion.button>
          </form>

          <p className="mt-6 text-center text-sm" style={{ color: "rgba(240,240,255,0.35)", fontFamily: "'DM Sans', sans-serif" }}>
            New to Viora?{" "}
            <Link to="/signup" className="hover:text-purple-400 transition-colors" style={{ color: "#a855f7" }}>
              Create an account
            </Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
