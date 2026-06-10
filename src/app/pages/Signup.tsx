import { useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Eye, EyeOff, Sparkles, ArrowRight, Check } from "lucide-react";

const steps = ["Account", "Profile", "Preferences"];

export function Signup() {
  const [step, setStep] = useState(0);
  const [showPass, setShowPass] = useState(false);
  const [form, setForm] = useState({
    email: "", password: "", firstName: "", lastName: "", phone: "",
    interests: [] as string[],
  });

  const interests = ["Watches", "Bags", "Eyewear", "Fragrance", "Clothing", "Jewelry", "Shoes", "Home"];

  const toggleInterest = (item: string) => {
    setForm((f) => ({
      ...f,
      interests: f.interests.includes(item) ? f.interests.filter((i) => i !== item) : [...f.interests, item],
    }));
  };

  return (
    <div className="min-h-screen flex" style={{ background: "#06060f" }}>
      {/* Left decorative */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden items-center justify-center">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=800&h=1000&fit=crop&auto=format"
            alt=""
            className="w-full h-full object-cover opacity-25"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(135deg, rgba(6,6,15,0.92) 0%, rgba(168,85,247,0.25) 50%, rgba(6,6,15,0.85) 100%)" }} />
        </div>
        <motion.div animate={{ scale: [1, 1.2, 1] }} transition={{ duration: 6, repeat: Infinity }} className="absolute top-1/3 left-1/3 w-72 h-72 rounded-full" style={{ background: "radial-gradient(circle, rgba(124,58,237,0.4), transparent)", filter: "blur(50px)" }} />
        <div className="relative z-10 text-center px-12">
          <div className="flex items-center justify-center gap-2 mb-8">
            <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: "linear-gradient(135deg, #7c3aed, #06b6d4)" }}>
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", fontWeight: 700, color: "#f0f0ff" }}>viora</span>
          </div>
          <h2 style={{ fontFamily: "'Playfair Display', serif", fontSize: "2rem", fontWeight: 700, color: "#f0f0ff", lineHeight: 1.25 }}>
            Become Part of
            <br />
            the Exceptional.
          </h2>
          <p className="mt-4" style={{ color: "rgba(240,240,255,0.4)", fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}>
            Members enjoy exclusive access to limited drops, personal styling, and secret sales.
          </p>
          {/* Perks list */}
          <div className="mt-8 space-y-3 text-left">
            {["Early access to exclusive drops", "Personal style concierge", "Free express shipping always", "Member-only pricing"].map((perk) => (
              <div key={perk} className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{ background: "rgba(124,58,237,0.3)", border: "1px solid rgba(124,58,237,0.4)" }}>
                  <Check className="w-3 h-3" style={{ color: "#a855f7" }} />
                </div>
                <span style={{ color: "rgba(240,240,255,0.55)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem" }}>{perk}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="w-full max-w-md"
        >
          {/* Mobile logo */}
          <div className="lg:hidden flex items-center gap-2 mb-10">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "linear-gradient(135deg, #7c3aed, #06b6d4)" }}>
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.35rem", fontWeight: 700, color: "#f0f0ff" }}>viora</span>
          </div>

          {/* Progress */}
          <div className="flex items-center gap-2 mb-8">
            {steps.map((s, i) => (
              <div key={s} className="flex items-center gap-2">
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-300"
                  style={{
                    background: i < step ? "linear-gradient(135deg, #7c3aed, #a855f7)" : i === step ? "rgba(124,58,237,0.3)" : "rgba(255,255,255,0.05)",
                    border: i === step ? "1px solid #7c3aed" : "1px solid rgba(255,255,255,0.08)",
                    color: i <= step ? "#fff" : "rgba(240,240,255,0.3)",
                    fontFamily: "'DM Mono', monospace",
                  }}
                >
                  {i < step ? <Check className="w-3 h-3" /> : i + 1}
                </div>
                <span className="text-xs" style={{ color: i === step ? "#a855f7" : "rgba(240,240,255,0.25)", fontFamily: "'DM Sans', sans-serif" }}>{s}</span>
                {i < steps.length - 1 && <div className="flex-1 h-px w-6" style={{ background: i < step ? "rgba(124,58,237,0.5)" : "rgba(255,255,255,0.06)" }} />}
              </div>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {step === 0 && (
              <motion.div key="step0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h1 className="mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", fontWeight: 700, color: "#f0f0ff" }}>
                  Create Account
                </h1>
                <p className="mb-6" style={{ color: "rgba(240,240,255,0.4)", fontFamily: "'DM Sans', sans-serif" }}>
                  Begin your journey into the extraordinary.
                </p>

                <div className="grid grid-cols-2 gap-3 mb-5">
                  {[{ label: "Google", icon: "G" }, { label: "Apple", icon: "⌘" }].map((s) => (
                    <button key={s.label} className="flex items-center justify-center gap-2 py-3 rounded-xl text-sm transition-all hover:bg-white/[0.07]" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(240,240,255,0.7)", fontFamily: "'DM Sans', sans-serif" }}>
                      <span style={{ fontWeight: 700 }}>{s.icon}</span> {s.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-3 mb-5">
                  <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.07)" }} />
                  <span style={{ color: "rgba(240,240,255,0.2)", fontFamily: "'DM Mono', monospace", fontSize: "0.65rem" }}>or email</span>
                  <div className="flex-1 h-px" style={{ background: "rgba(255,255,255,0.07)" }} />
                </div>

                <div className="space-y-4 mb-6">
                  <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email address" className="w-full px-4 py-3 rounded-xl outline-none text-sm" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif" }} />
                  <div className="relative">
                    <input type={showPass ? "text" : "password"} value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Create password" className="w-full px-4 py-3 pr-11 rounded-xl outline-none text-sm" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif" }} />
                    <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2" style={{ color: "rgba(240,240,255,0.3)" }}>
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button onClick={() => setStep(1)} className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-medium" style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7)", fontFamily: "'DM Sans', sans-serif", boxShadow: "0 8px 24px rgba(124,58,237,0.3)" }}>
                  Continue <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h1 className="mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", fontWeight: 700, color: "#f0f0ff" }}>Your Profile</h1>
                <p className="mb-6" style={{ color: "rgba(240,240,255,0.4)", fontFamily: "'DM Sans', sans-serif" }}>Tell us who you are.</p>

                <div className="space-y-4 mb-6">
                  <div className="grid grid-cols-2 gap-3">
                    <input type="text" value={form.firstName} onChange={(e) => setForm({ ...form, firstName: e.target.value })} placeholder="First name" className="px-4 py-3 rounded-xl outline-none text-sm w-full" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif" }} />
                    <input type="text" value={form.lastName} onChange={(e) => setForm({ ...form, lastName: e.target.value })} placeholder="Last name" className="px-4 py-3 rounded-xl outline-none text-sm w-full" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif" }} />
                  </div>
                  <input type="tel" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone (optional)" className="w-full px-4 py-3 rounded-xl outline-none text-sm" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif" }} />
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep(0)} className="flex-1 py-3.5 rounded-xl text-sm transition-all hover:bg-white/5" style={{ border: "1px solid rgba(255,255,255,0.08)", color: "rgba(240,240,255,0.5)", fontFamily: "'DM Sans', sans-serif" }}>Back</button>
                  <button onClick={() => setStep(2)} className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-medium" style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7)", fontFamily: "'DM Sans', sans-serif" }}>
                    Continue <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                <h1 className="mb-1" style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.8rem", fontWeight: 700, color: "#f0f0ff" }}>Your Taste</h1>
                <p className="mb-6" style={{ color: "rgba(240,240,255,0.4)", fontFamily: "'DM Sans', sans-serif" }}>What moves you? We'll personalise your experience.</p>

                <div className="grid grid-cols-2 gap-2 mb-6">
                  {interests.map((item) => {
                    const selected = form.interests.includes(item);
                    return (
                      <button
                        key={item}
                        onClick={() => toggleInterest(item)}
                        className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm transition-all duration-200"
                        style={{
                          background: selected ? "rgba(124,58,237,0.2)" : "rgba(255,255,255,0.03)",
                          border: selected ? "1px solid rgba(124,58,237,0.5)" : "1px solid rgba(255,255,255,0.07)",
                          color: selected ? "#a855f7" : "rgba(240,240,255,0.5)",
                          fontFamily: "'DM Sans', sans-serif",
                        }}
                      >
                        {selected && <Check className="w-3 h-3" />} {item}
                      </button>
                    );
                  })}
                </div>

                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="flex-1 py-3.5 rounded-xl text-sm transition-all hover:bg-white/5" style={{ border: "1px solid rgba(255,255,255,0.08)", color: "rgba(240,240,255,0.5)", fontFamily: "'DM Sans', sans-serif" }}>Back</button>
                  <Link to="/" className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-medium text-sm" style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7)", fontFamily: "'DM Sans', sans-serif" }}>
                    Join Viora <Sparkles className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <p className="mt-6 text-center text-sm" style={{ color: "rgba(240,240,255,0.3)", fontFamily: "'DM Sans', sans-serif" }}>
            Already a member?{" "}
            <Link to="/login" className="hover:text-purple-400 transition-colors" style={{ color: "#a855f7" }}>Sign in</Link>
          </p>
        </motion.div>
      </div>
    </div>
  );
}
