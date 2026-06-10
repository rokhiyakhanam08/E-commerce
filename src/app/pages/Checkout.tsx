import { useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Check, CreditCard, MapPin, Truck, ChevronRight, Lock, Sparkles } from "lucide-react";

const steps = [
  { id: "address", label: "Address", icon: MapPin },
  { id: "shipping", label: "Shipping", icon: Truck },
  { id: "payment", label: "Payment", icon: CreditCard },
  { id: "confirm", label: "Confirm", icon: Check },
];

function InputField({ label, placeholder, value, onChange, type = "text" }: { label: string; placeholder: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <div>
      <label className="block mb-1.5 text-sm" style={{ color: "rgba(240,240,255,0.5)", fontFamily: "'DM Sans', sans-serif" }}>{label}</label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full px-4 py-3 rounded-xl outline-none text-sm transition-all"
        style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(124,58,237,0.15)", color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif" }}
      />
    </div>
  );
}

export function Checkout() {
  const [step, setStep] = useState(0);
  const [address, setAddress] = useState({ first: "", last: "", line1: "", line2: "", city: "", state: "", zip: "", country: "United States" });
  const [shippingMethod, setShippingMethod] = useState("standard");
  const [payment, setPayment] = useState({ card: "", name: "", expiry: "", cvv: "" });
  const [complete, setComplete] = useState(false);

  const shippingOptions = [
    { id: "standard", label: "Standard", sub: "5-7 business days", price: 0 },
    { id: "express", label: "Express", sub: "1-2 business days", price: 25 },
    { id: "overnight", label: "Overnight", sub: "Next business day", price: 45 },
  ];

  const orderTotal = 4765;

  if (complete) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-24 px-6" style={{ background: "#06060f" }}>
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
            className="w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6"
            style={{ background: "linear-gradient(135deg, #059669, #10b981)", boxShadow: "0 0 40px rgba(16,185,129,0.3)" }}
          >
            <Check className="w-10 h-10 text-white" strokeWidth={3} />
          </motion.div>
          <h1 className="mb-3" style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontSize: "2.5rem", fontWeight: 700 }}>
            Order Confirmed
          </h1>
          <p className="mb-2" style={{ color: "rgba(240,240,255,0.5)", fontFamily: "'DM Sans', sans-serif" }}>
            Thank you. Your curation is on its way.
          </p>
          <p className="mb-8" style={{ color: "#a855f7", fontFamily: "'DM Mono', monospace", fontSize: "0.875rem" }}>
            Order #VIO-29471 · Confirmation sent to your email
          </p>
          <Link to="/" className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-white font-medium" style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7)", fontFamily: "'DM Sans', sans-serif", boxShadow: "0 8px 24px rgba(124,58,237,0.3)" }}>
            <Sparkles className="w-4 h-4" /> Continue Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-16" style={{ background: "#06060f" }}>
      <div className="max-w-5xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <p className="mb-1 text-xs uppercase tracking-widest" style={{ color: "#a855f7", fontFamily: "'DM Mono', monospace" }}>✦ Secure Checkout</p>
          <h1 style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 700 }}>
            Complete Your Order
          </h1>
        </motion.div>

        {/* Progress tracker */}
        <div className="flex items-center mb-10">
          {steps.map((s, i) => (
            <div key={s.id} className="flex items-center flex-1 last:flex-none">
              <button
                onClick={() => i < step && setStep(i)}
                className="flex flex-col items-center gap-1.5"
                style={{ cursor: i < step ? "pointer" : "default" }}
              >
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300"
                  style={{
                    background: i < step ? "linear-gradient(135deg, #7c3aed, #a855f7)" : i === step ? "rgba(124,58,237,0.25)" : "rgba(255,255,255,0.04)",
                    border: i === step ? "2px solid #7c3aed" : i < step ? "none" : "2px solid rgba(255,255,255,0.08)",
                    boxShadow: i === step ? "0 0 20px rgba(124,58,237,0.4)" : "none",
                  }}
                >
                  {i < step
                    ? <Check className="w-4 h-4 text-white" />
                    : <s.icon className="w-4 h-4" style={{ color: i === step ? "#a855f7" : "rgba(240,240,255,0.3)" }} />
                  }
                </div>
                <span style={{ fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", color: i === step ? "#a855f7" : i < step ? "rgba(240,240,255,0.5)" : "rgba(240,240,255,0.2)" }}>
                  {s.label}
                </span>
              </button>
              {i < steps.length - 1 && (
                <div className="flex-1 h-px mx-2 transition-all duration-500" style={{ background: i < step ? "linear-gradient(90deg, #7c3aed, #a855f7)" : "rgba(255,255,255,0.06)" }} />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <motion.div
              className="p-6 rounded-2xl"
              style={{ background: "rgba(14,14,26,0.9)", border: "1px solid rgba(124,58,237,0.15)" }}
            >
              <AnimatePresence mode="wait">
                {step === 0 && (
                  <motion.div key="addr" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h2 className="mb-6" style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontSize: "1.3rem", fontWeight: 700 }}>Delivery Address</h2>
                    <div className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <InputField label="First Name" placeholder="Sophia" value={address.first} onChange={(v) => setAddress({ ...address, first: v })} />
                        <InputField label="Last Name" placeholder="Marchetti" value={address.last} onChange={(v) => setAddress({ ...address, last: v })} />
                      </div>
                      <InputField label="Address Line 1" placeholder="12 Mayfair Court" value={address.line1} onChange={(v) => setAddress({ ...address, line1: v })} />
                      <InputField label="Address Line 2" placeholder="Apt, Suite, etc. (optional)" value={address.line2} onChange={(v) => setAddress({ ...address, line2: v })} />
                      <div className="grid grid-cols-3 gap-4">
                        <InputField label="City" placeholder="London" value={address.city} onChange={(v) => setAddress({ ...address, city: v })} />
                        <InputField label="State / Region" placeholder="Greater London" value={address.state} onChange={(v) => setAddress({ ...address, state: v })} />
                        <InputField label="Postal Code" placeholder="SW1A 1AA" value={address.zip} onChange={(v) => setAddress({ ...address, zip: v })} />
                      </div>
                      <div>
                        <label className="block mb-1.5 text-sm" style={{ color: "rgba(240,240,255,0.5)", fontFamily: "'DM Sans', sans-serif" }}>Country</label>
                        <select
                          value={address.country}
                          onChange={(e) => setAddress({ ...address, country: e.target.value })}
                          className="w-full px-4 py-3 rounded-xl outline-none text-sm"
                          style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(124,58,237,0.15)", color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif" }}
                        >
                          {["United States", "United Kingdom", "France", "Germany", "Italy", "Japan", "Australia"].map((c) => (
                            <option key={c} value={c} style={{ background: "#0e0e1a" }}>{c}</option>
                          ))}
                        </select>
                      </div>
                    </div>
                    <button onClick={() => setStep(1)} className="mt-6 w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-medium" style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7)", fontFamily: "'DM Sans', sans-serif" }}>
                      Continue to Shipping <ChevronRight className="w-4 h-4" />
                    </button>
                  </motion.div>
                )}

                {step === 1 && (
                  <motion.div key="ship" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h2 className="mb-6" style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontSize: "1.3rem", fontWeight: 700 }}>Shipping Method</h2>
                    <div className="space-y-3 mb-6">
                      {shippingOptions.map((opt) => (
                        <label
                          key={opt.id}
                          className="flex items-center justify-between p-4 rounded-xl cursor-pointer transition-all"
                          style={{ background: shippingMethod === opt.id ? "rgba(124,58,237,0.12)" : "rgba(255,255,255,0.03)", border: shippingMethod === opt.id ? "1px solid rgba(124,58,237,0.5)" : "1px solid rgba(255,255,255,0.07)" }}
                        >
                          <div className="flex items-center gap-3">
                            <div className="w-4 h-4 rounded-full flex items-center justify-center" style={{ border: `2px solid ${shippingMethod === opt.id ? "#7c3aed" : "rgba(255,255,255,0.2)"}` }}>
                              {shippingMethod === opt.id && <div className="w-2 h-2 rounded-full" style={{ background: "#7c3aed" }} />}
                            </div>
                            <input type="radio" className="hidden" name="shipping" value={opt.id} checked={shippingMethod === opt.id} onChange={() => setShippingMethod(opt.id)} />
                            <div>
                              <p style={{ color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.9rem" }}>{opt.label}</p>
                              <p style={{ color: "rgba(240,240,255,0.4)", fontFamily: "'DM Mono', monospace", fontSize: "0.7rem" }}>{opt.sub}</p>
                            </div>
                          </div>
                          <span style={{ color: opt.price === 0 ? "#10b981" : "#f0f0ff", fontFamily: "'Playfair Display', serif", fontWeight: 600 }}>
                            {opt.price === 0 ? "Free" : `$${opt.price}`}
                          </span>
                        </label>
                      ))}
                    </div>
                    <div className="flex gap-3">
                      <button onClick={() => setStep(0)} className="flex-1 py-3 rounded-xl text-sm hover:bg-white/5 transition-all" style={{ border: "1px solid rgba(255,255,255,0.08)", color: "rgba(240,240,255,0.5)", fontFamily: "'DM Sans', sans-serif" }}>Back</button>
                      <button onClick={() => setStep(2)} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-medium" style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7)", fontFamily: "'DM Sans', sans-serif" }}>
                        Continue <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div key="pay" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h2 className="mb-6" style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontSize: "1.3rem", fontWeight: 700 }}>Payment Details</h2>
                    <div className="space-y-4 mb-6">
                      <InputField label="Card Number" placeholder="4242 4242 4242 4242" value={payment.card} onChange={(v) => setPayment({ ...payment, card: v })} />
                      <InputField label="Cardholder Name" placeholder="Sophia Marchetti" value={payment.name} onChange={(v) => setPayment({ ...payment, name: v })} />
                      <div className="grid grid-cols-2 gap-4">
                        <InputField label="Expiry (MM/YY)" placeholder="09/28" value={payment.expiry} onChange={(v) => setPayment({ ...payment, expiry: v })} />
                        <InputField label="CVV" placeholder="•••" value={payment.cvv} onChange={(v) => setPayment({ ...payment, cvv: v })} type="password" />
                      </div>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-3 rounded-xl mb-4" style={{ background: "rgba(16,185,129,0.08)", border: "1px solid rgba(16,185,129,0.2)" }}>
                      <Lock className="w-3.5 h-3.5" style={{ color: "#10b981" }} />
                      <span style={{ color: "rgba(240,240,255,0.5)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem" }}>Secured with 256-bit SSL encryption</span>
                    </div>
                    <div className="flex gap-3">
                      <button onClick={() => setStep(1)} className="flex-1 py-3 rounded-xl text-sm hover:bg-white/5 transition-all" style={{ border: "1px solid rgba(255,255,255,0.08)", color: "rgba(240,240,255,0.5)", fontFamily: "'DM Sans', sans-serif" }}>Back</button>
                      <button onClick={() => setStep(3)} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-medium" style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7)", fontFamily: "'DM Sans', sans-serif" }}>
                        Review Order <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div key="confirm" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
                    <h2 className="mb-6" style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontSize: "1.3rem", fontWeight: 700 }}>Review & Confirm</h2>
                    {[
                      { title: "Delivery Address", content: `${address.first || "Sophia"} ${address.last || "Marchetti"} · ${address.line1 || "12 Mayfair Court"}, ${address.city || "London"}` },
                      { title: "Shipping Method", content: shippingOptions.find((o) => o.id === shippingMethod)?.label + " · " + shippingOptions.find((o) => o.id === shippingMethod)?.sub },
                      { title: "Payment", content: "•••• •••• •••• 4242 (Visa)" },
                    ].map((item) => (
                      <div key={item.title} className="flex justify-between py-4 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                        <span style={{ color: "rgba(240,240,255,0.4)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem" }}>{item.title}</span>
                        <span style={{ color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", textAlign: "right", maxWidth: "60%" }}>{item.content}</span>
                      </div>
                    ))}
                    <p className="mt-4 text-xs" style={{ color: "rgba(240,240,255,0.25)", fontFamily: "'DM Sans', sans-serif" }}>
                      By placing your order, you agree to Viora's Terms of Service and Privacy Policy.
                    </p>
                    <div className="flex gap-3 mt-6">
                      <button onClick={() => setStep(2)} className="flex-1 py-3 rounded-xl text-sm hover:bg-white/5 transition-all" style={{ border: "1px solid rgba(255,255,255,0.08)", color: "rgba(240,240,255,0.5)", fontFamily: "'DM Sans', sans-serif" }}>Back</button>
                      <button onClick={() => setComplete(true)} className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-white font-medium" style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7)", fontFamily: "'DM Sans', sans-serif", boxShadow: "0 8px 24px rgba(124,58,237,0.3)" }}>
                        <Lock className="w-3.5 h-3.5" /> Place Order
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>

          {/* Order summary sidebar */}
          <div className="h-fit sticky top-28">
            <div className="p-5 rounded-2xl" style={{ background: "rgba(14,14,26,0.9)", border: "1px solid rgba(124,58,237,0.15)" }}>
              <h3 className="mb-4" style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontWeight: 700 }}>Your Order</h3>
              <div className="space-y-3 mb-4">
                {[{ name: "Obsidian Chronograph Elite", price: 2890 }, { name: "Velvet Noir Crossbody ×2", price: 2900 }, { name: "Satin Midnight Perfume", price: 420 }].map((item) => (
                  <div key={item.name} className="flex justify-between gap-3">
                    <span style={{ color: "rgba(240,240,255,0.5)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.8rem" }}>{item.name}</span>
                    <span style={{ color: "#f0f0ff", fontFamily: "'DM Mono', monospace", fontSize: "0.8rem", whiteSpace: "nowrap" }}>${item.price.toLocaleString()}</span>
                  </div>
                ))}
              </div>
              <div className="h-px mb-4" style={{ background: "rgba(255,255,255,0.06)" }} />
              <div className="flex justify-between">
                <span style={{ color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif", fontWeight: 600, fontSize: "0.875rem" }}>Total</span>
                <span style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontWeight: 700, fontSize: "1.1rem" }}>${orderTotal.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
