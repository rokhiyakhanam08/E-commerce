import { useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Trash2, Plus, Minus, Tag, ArrowRight, ShoppingBag, X } from "lucide-react";
import { products } from "../data/products";

interface CartItem {
  product: typeof products[0];
  qty: number;
  size: string;
}

export function Cart() {
  const [items, setItems] = useState<CartItem[]>([
    { product: products[0], qty: 1, size: "M" },
    { product: products[1], qty: 2, size: "One Size" },
    { product: products[3], qty: 1, size: "50ml" },
  ]);
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [couponError, setCouponError] = useState(false);

  const updateQty = (id: number, delta: number) => {
    setItems((prev) => prev.map((i) => i.product.id === id ? { ...i, qty: Math.max(1, i.qty + delta) } : i));
  };
  const removeItem = (id: number) => setItems((prev) => prev.filter((i) => i.product.id !== id));

  const subtotal = items.reduce((sum, i) => sum + i.product.price * i.qty, 0);
  const discount = couponApplied ? Math.round(subtotal * 0.1) : 0;
  const shipping = subtotal > 500 ? 0 : 25;
  const total = subtotal - discount + shipping;

  const applyCoupon = () => {
    if (coupon.toUpperCase() === "VIORA10") { setCouponApplied(true); setCouponError(false); }
    else { setCouponError(true); setCouponApplied(false); }
  };

  return (
    <div className="min-h-screen pt-24 pb-16" style={{ background: "#06060f" }}>
      <div className="max-w-7xl mx-auto px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <p className="mb-1 text-xs uppercase tracking-widest" style={{ color: "#a855f7", fontFamily: "'DM Mono', monospace" }}>✦ Your Selection</p>
          <h1 style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontSize: "clamp(2rem, 5vw, 3rem)", fontWeight: 700 }}>
            Shopping Bag
          </h1>
          <p style={{ color: "rgba(240,240,255,0.4)", fontFamily: "'DM Sans', sans-serif", marginTop: 4 }}>{items.length} items</p>
        </motion.div>

        {items.length === 0 ? (
          <div className="text-center py-32">
            <ShoppingBag className="w-16 h-16 mx-auto mb-6 opacity-20" style={{ color: "#a855f7" }} />
            <p style={{ fontFamily: "'Playfair Display', serif", color: "rgba(240,240,255,0.3)", fontSize: "1.5rem" }}>Your bag is empty</p>
            <Link to="/products" className="inline-flex items-center gap-2 mt-6 px-6 py-3 rounded-full text-white text-sm" style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7)", fontFamily: "'DM Sans', sans-serif" }}>
              Continue Shopping <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Items */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence>
                {items.map((item) => (
                  <motion.div
                    key={item.product.id}
                    layout
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -40 }}
                    transition={{ duration: 0.3 }}
                    className="flex gap-4 p-4 rounded-2xl"
                    style={{ background: "rgba(14,14,26,0.9)", border: "1px solid rgba(124,58,237,0.1)" }}
                  >
                    <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                      <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p style={{ color: "#7c3aed", fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>{item.product.brand}</p>
                          <h3 className="leading-snug mt-0.5 truncate" style={{ color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.9rem" }}>{item.product.name}</h3>
                          <p style={{ color: "rgba(240,240,255,0.35)", fontFamily: "'DM Mono', monospace", fontSize: "0.7rem", marginTop: 2 }}>Size: {item.size}</p>
                        </div>
                        <button onClick={() => removeItem(item.product.id)} className="w-7 h-7 rounded-full flex items-center justify-center transition-all hover:bg-red-500/10 flex-shrink-0" style={{ color: "rgba(240,240,255,0.3)" }}>
                          <X className="w-3.5 h-3.5" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center gap-2">
                          <button onClick={() => updateQty(item.product.id, -1)} className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:bg-white/8" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(240,240,255,0.6)" }}>
                            <Minus className="w-3 h-3" />
                          </button>
                          <span style={{ color: "#f0f0ff", fontFamily: "'DM Mono', monospace", minWidth: 20, textAlign: "center", fontSize: "0.875rem" }}>{item.qty}</span>
                          <button onClick={() => updateQty(item.product.id, 1)} className="w-7 h-7 rounded-lg flex items-center justify-center transition-all hover:bg-white/8" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(240,240,255,0.6)" }}>
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontWeight: 600, fontSize: "1rem" }}>
                          ${(item.product.price * item.qty).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              {/* Coupon */}
              <div className="p-5 rounded-2xl" style={{ background: "rgba(14,14,26,0.8)", border: "1px solid rgba(124,58,237,0.1)" }}>
                <div className="flex items-center gap-2 mb-4">
                  <Tag className="w-4 h-4" style={{ color: "#a855f7" }} />
                  <span style={{ color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.9rem" }}>Promo Code</span>
                </div>
                <div className="flex gap-3">
                  <input
                    type="text"
                    value={coupon}
                    onChange={(e) => setCoupon(e.target.value)}
                    placeholder="Enter code (try VIORA10)"
                    className="flex-1 px-4 py-2.5 rounded-xl outline-none text-sm"
                    style={{ background: "rgba(255,255,255,0.04)", border: `1px solid ${couponError ? "rgba(239,68,68,0.4)" : "rgba(124,58,237,0.2)"}`, color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif" }}
                  />
                  <button
                    onClick={applyCoupon}
                    className="px-5 py-2.5 rounded-xl text-sm font-medium transition-all hover:scale-105"
                    style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7)", color: "#fff", fontFamily: "'DM Sans', sans-serif" }}
                  >
                    Apply
                  </button>
                </div>
                {couponApplied && <p className="mt-2 text-sm" style={{ color: "#10b981", fontFamily: "'DM Sans', sans-serif" }}>✓ 10% discount applied!</p>}
                {couponError && <p className="mt-2 text-sm" style={{ color: "#f87171", fontFamily: "'DM Sans', sans-serif" }}>Invalid code. Try VIORA10.</p>}
              </div>
            </div>

            {/* Order summary */}
            <div className="h-fit sticky top-28">
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="p-6 rounded-2xl"
                style={{ background: "rgba(14,14,26,0.9)", border: "1px solid rgba(124,58,237,0.15)" }}
              >
                <h2 className="mb-5" style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontSize: "1.2rem", fontWeight: 700 }}>
                  Order Summary
                </h2>

                <div className="space-y-3 mb-5">
                  <div className="flex justify-between">
                    <span style={{ color: "rgba(240,240,255,0.5)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem" }}>Subtotal</span>
                    <span style={{ color: "#f0f0ff", fontFamily: "'DM Mono', monospace", fontSize: "0.875rem" }}>${subtotal.toLocaleString()}</span>
                  </div>
                  {couponApplied && (
                    <div className="flex justify-between">
                      <span style={{ color: "#10b981", fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem" }}>Discount (VIORA10)</span>
                      <span style={{ color: "#10b981", fontFamily: "'DM Mono', monospace", fontSize: "0.875rem" }}>-${discount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span style={{ color: "rgba(240,240,255,0.5)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem" }}>Shipping</span>
                    <span style={{ color: shipping === 0 ? "#10b981" : "#f0f0ff", fontFamily: "'DM Mono', monospace", fontSize: "0.875rem" }}>
                      {shipping === 0 ? "Free" : `$${shipping}`}
                    </span>
                  </div>
                  <div className="h-px my-2" style={{ background: "rgba(255,255,255,0.07)" }} />
                  <div className="flex justify-between">
                    <span style={{ color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>Total</span>
                    <span style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontWeight: 700, fontSize: "1.2rem" }}>${total.toLocaleString()}</span>
                  </div>
                </div>

                {shipping > 0 && (
                  <div className="px-3 py-2.5 rounded-xl mb-4" style={{ background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.2)" }}>
                    <p style={{ color: "#a855f7", fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem" }}>
                      Add ${(500 - subtotal).toLocaleString()} more for free shipping
                    </p>
                  </div>
                )}

                <Link
                  to="/checkout"
                  className="w-full flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-medium transition-all hover:scale-105 hover:shadow-xl mb-3"
                  style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7)", fontFamily: "'DM Sans', sans-serif", boxShadow: "0 8px 24px rgba(124,58,237,0.3)" }}
                >
                  Checkout <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/products"
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl text-sm transition-all hover:bg-white/5"
                  style={{ border: "1px solid rgba(255,255,255,0.08)", color: "rgba(240,240,255,0.5)", fontFamily: "'DM Sans', sans-serif" }}
                >
                  Continue Shopping
                </Link>

                {/* Accepted payments */}
                <div className="mt-5 pt-4 border-t" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                  <p style={{ color: "rgba(240,240,255,0.25)", fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", textAlign: "center", marginBottom: 8 }}>
                    SECURE PAYMENT
                  </p>
                  <div className="flex justify-center gap-2">
                    {["Visa", "MC", "Amex", "PayPal", "Apple Pay"].map((p) => (
                      <div key={p} className="px-2.5 py-1 rounded-md" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.07)" }}>
                        <span style={{ color: "rgba(240,240,255,0.3)", fontFamily: "'DM Mono', monospace", fontSize: "0.6rem" }}>{p}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
