import { useState } from "react";
import { useParams, Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Star, Heart, ShoppingBag, Truck, Shield, RotateCcw, ChevronLeft, ChevronRight, Plus, Minus, Share2, Check } from "lucide-react";
import { products } from "../data/products";
import { ProductCard } from "../components/ProductCard";

const extraImages = [
  "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&h=600&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=600&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&h=600&fit=crop&auto=format",
  "https://images.unsplash.com/photo-1541643600914-78b084683702?w=600&h=600&fit=crop&auto=format",
];

const reviews = [
  { name: "Isabelle C.", rating: 5, date: "Nov 2025", comment: "Absolutely exquisite. The craftsmanship is beyond what I expected. Every detail is perfect." },
  { name: "Marcus T.", rating: 5, date: "Oct 2025", comment: "Worth every penny. The quality speaks for itself and the delivery was immaculate." },
  { name: "Priya K.", rating: 4, date: "Sep 2025", comment: "Beautiful piece. Slightly different shade in person but still stunning. Very happy." },
];

export function ProductDetail() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id)) || products[0];
  const [activeImg, setActiveImg] = useState(0);
  const [qty, setQty] = useState(1);
  const [liked, setLiked] = useState(false);
  const [added, setAdded] = useState(false);
  const [selectedSize, setSelectedSize] = useState("M");
  const [tab, setTab] = useState("description");

  const allImages = [product.image, ...extraImages.slice(0, 3)];
  const related = products.filter((p) => p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div className="min-h-screen pt-24 pb-16" style={{ background: "#06060f" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-8 text-sm" style={{ color: "rgba(240,240,255,0.35)", fontFamily: "'DM Sans', sans-serif" }}>
          <Link to="/products" className="hover:text-purple-400 transition-colors">Products</Link>
          <span>/</span>
          <span style={{ color: "#a855f7" }}>{product.name}</span>
        </div>

        {/* Main content */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-24">
          {/* Image gallery */}
          <div className="space-y-4">
            {/* Main image */}
            <motion.div
              className="relative rounded-3xl overflow-hidden aspect-square"
              style={{ background: "#0e0e1a", border: "1px solid rgba(124,58,237,0.15)" }}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeImg}
                  src={allImages[activeImg]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                />
              </AnimatePresence>

              {/* Nav arrows */}
              <button
                onClick={() => setActiveImg((a) => (a - 1 + allImages.length) % allImages.length)}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ background: "rgba(6,6,15,0.7)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(240,240,255,0.7)", backdropFilter: "blur(8px)" }}
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                onClick={() => setActiveImg((a) => (a + 1) % allImages.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                style={{ background: "rgba(6,6,15,0.7)", border: "1px solid rgba(255,255,255,0.1)", color: "rgba(240,240,255,0.7)", backdropFilter: "blur(8px)" }}
              >
                <ChevronRight className="w-4 h-4" />
              </button>

              {/* Badge */}
              {product.badge && (
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold" style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7)", color: "#fff", fontFamily: "'DM Mono', monospace" }}>
                  {product.badge}
                </div>
              )}
            </motion.div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-3">
              {allImages.map((img, i) => (
                <button
                  key={i}
                  onClick={() => setActiveImg(i)}
                  className="rounded-xl overflow-hidden aspect-square transition-all duration-200"
                  style={{ border: i === activeImg ? "2px solid #7c3aed" : "2px solid rgba(255,255,255,0.05)", boxShadow: i === activeImg ? "0 0 15px rgba(124,58,237,0.3)" : "none" }}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Product info — sticky */}
          <div className="lg:sticky lg:top-28 h-fit">
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
              <div className="flex items-start justify-between mb-3">
                <p style={{ color: "#7c3aed", fontFamily: "'DM Mono', monospace", fontSize: "0.75rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>
                  {product.brand}
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => setLiked(!liked)}
                    className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110"
                    style={{ background: liked ? "rgba(168,85,247,0.2)" : "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: liked ? "#a855f7" : "rgba(240,240,255,0.5)" }}
                  >
                    <Heart className={`w-4 h-4 ${liked ? "fill-current" : ""}`} />
                  </button>
                  <button className="w-9 h-9 rounded-full flex items-center justify-center transition-all hover:scale-110" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(240,240,255,0.5)" }}>
                    <Share2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <h1 className="mb-4 leading-tight" style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontSize: "clamp(1.5rem, 3vw, 2.2rem)", fontWeight: 700 }}>
                {product.name}
              </h1>

              {/* Rating */}
              <div className="flex items-center gap-2 mb-6">
                <div className="flex gap-0.5">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} className="w-4 h-4" style={{ color: s <= Math.round(product.rating) ? "#f59e0b" : "rgba(255,255,255,0.1)", fill: s <= Math.round(product.rating) ? "#f59e0b" : "transparent" }} />
                  ))}
                </div>
                <span style={{ color: "rgba(240,240,255,0.4)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem" }}>
                  {product.rating} ({product.reviews} reviews)
                </span>
              </div>

              {/* Price */}
              <div className="flex items-center gap-3 mb-6">
                <span style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontSize: "2rem", fontWeight: 700 }}>
                  ${product.price.toLocaleString()}
                </span>
                {product.originalPrice && (
                  <span style={{ color: "rgba(240,240,255,0.3)", fontFamily: "'DM Sans', sans-serif", fontSize: "1.1rem", textDecoration: "line-through" }}>
                    ${product.originalPrice.toLocaleString()}
                  </span>
                )}
                {product.originalPrice && (
                  <span className="px-2.5 py-0.5 rounded-full text-sm font-medium" style={{ background: "rgba(239,68,68,0.15)", border: "1px solid rgba(239,68,68,0.3)", color: "#f87171", fontFamily: "'DM Mono', monospace" }}>
                    -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </span>
                )}
              </div>

              <div className="h-px mb-6" style={{ background: "rgba(255,255,255,0.06)" }} />

              {/* Size selector */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <label style={{ color: "rgba(240,240,255,0.6)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem" }}>Size</label>
                  <button style={{ color: "#a855f7", fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem" }}>Size Guide</button>
                </div>
                <div className="flex gap-2 flex-wrap">
                  {["XS", "S", "M", "L", "XL", "XXL"].map((s) => (
                    <button
                      key={s}
                      onClick={() => setSelectedSize(s)}
                      className="w-12 h-12 rounded-xl flex items-center justify-center text-sm transition-all duration-200"
                      style={{ background: s === selectedSize ? "rgba(124,58,237,0.25)" : "rgba(255,255,255,0.04)", border: s === selectedSize ? "1px solid #7c3aed" : "1px solid rgba(255,255,255,0.08)", color: s === selectedSize ? "#a855f7" : "rgba(240,240,255,0.5)", fontFamily: "'DM Mono', monospace" }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              {/* Qty */}
              <div className="mb-6">
                <label className="block mb-3 text-sm" style={{ color: "rgba(240,240,255,0.6)", fontFamily: "'DM Sans', sans-serif" }}>Quantity</label>
                <div className="flex items-center gap-3">
                  <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:bg-white/8" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(240,240,255,0.6)" }}>
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-10 text-center" style={{ color: "#f0f0ff", fontFamily: "'DM Mono', monospace", fontWeight: 500 }}>{qty}</span>
                  <button onClick={() => setQty(qty + 1)} className="w-10 h-10 rounded-xl flex items-center justify-center transition-all hover:bg-white/8" style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", color: "rgba(240,240,255,0.6)" }}>
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-3 mb-8">
                <motion.button
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.99 }}
                  onClick={handleAdd}
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-medium transition-all duration-200"
                  style={{ background: added ? "linear-gradient(135deg, #059669, #10b981)" : "linear-gradient(135deg, #7c3aed, #a855f7)", fontFamily: "'DM Sans', sans-serif", boxShadow: "0 8px 24px rgba(124,58,237,0.3)" }}
                >
                  {added ? <><Check className="w-4 h-4" /> Added to Cart</> : <><ShoppingBag className="w-4 h-4" /> Add to Cart</>}
                </motion.button>
                <button
                  className="flex-1 flex items-center justify-center gap-2 py-3.5 rounded-xl text-white font-medium transition-all hover:bg-white/8"
                  style={{ border: "1px solid rgba(124,58,237,0.4)", fontFamily: "'DM Sans', sans-serif" }}
                >
                  Buy Now
                </button>
              </div>

              {/* Trust signals */}
              <div className="grid grid-cols-3 gap-3">
                {[
                  { icon: Truck, label: "Free Delivery", sub: "Over $500" },
                  { icon: RotateCcw, label: "30-Day Returns", sub: "Hassle-free" },
                  { icon: Shield, label: "Authentic", sub: "Guaranteed" },
                ].map(({ icon: Icon, label, sub }) => (
                  <div key={label} className="flex flex-col items-center text-center p-3 rounded-xl gap-1.5" style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.05)" }}>
                    <Icon className="w-4 h-4" style={{ color: "#a855f7" }} />
                    <p style={{ color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif", fontSize: "0.72rem", fontWeight: 500 }}>{label}</p>
                    <p style={{ color: "rgba(240,240,255,0.3)", fontFamily: "'DM Mono', monospace", fontSize: "0.62rem" }}>{sub}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mb-16">
          <div className="flex gap-8 border-b mb-8" style={{ borderColor: "rgba(255,255,255,0.07)" }}>
            {["description", "reviews", "shipping"].map((t) => (
              <button
                key={t}
                onClick={() => setTab(t)}
                className="pb-3 text-sm capitalize transition-colors relative"
                style={{ color: tab === t ? "#a855f7" : "rgba(240,240,255,0.35)", fontFamily: "'DM Sans', sans-serif" }}
              >
                {t === "reviews" ? `Reviews (${reviews.length})` : t.charAt(0).toUpperCase() + t.slice(1)}
                {tab === t && (
                  <motion.div
                    layoutId="tab-indicator"
                    className="absolute bottom-0 left-0 right-0 h-0.5"
                    style={{ background: "linear-gradient(90deg, #7c3aed, #a855f7)" }}
                  />
                )}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            {tab === "description" && (
              <motion.div key="desc" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-2xl">
                <p className="leading-relaxed mb-4" style={{ color: "rgba(240,240,255,0.55)", fontFamily: "'DM Sans', sans-serif", fontWeight: 300, lineHeight: 1.8 }}>
                  This extraordinary piece represents the pinnacle of luxury craftsmanship. Each element has been meticulously considered
                  by the artisans at {product.brand}, combining centuries of tradition with contemporary sensibilities.
                </p>
                <p className="leading-relaxed" style={{ color: "rgba(240,240,255,0.55)", fontFamily: "'DM Sans', sans-serif", fontWeight: 300, lineHeight: 1.8 }}>
                  The {product.name} is a testament to the belief that true luxury lies in the details. Premium materials sourced from
                  the world's finest suppliers ensure this piece will endure as a cherished possession for decades.
                </p>
              </motion.div>
            )}
            {tab === "reviews" && (
              <motion.div key="rev" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-4 max-w-2xl">
                {reviews.map((r, i) => (
                  <div key={i} className="p-5 rounded-2xl" style={{ background: "rgba(14,14,26,0.8)", border: "1px solid rgba(124,58,237,0.1)" }}>
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <p style={{ color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.875rem" }}>{r.name}</p>
                        <p style={{ color: "rgba(240,240,255,0.3)", fontFamily: "'DM Mono', monospace", fontSize: "0.7rem" }}>{r.date}</p>
                      </div>
                      <div className="flex gap-0.5">
                        {[1, 2, 3, 4, 5].map((s) => (
                          <Star key={s} className="w-3 h-3" style={{ color: s <= r.rating ? "#f59e0b" : "rgba(255,255,255,0.1)", fill: s <= r.rating ? "#f59e0b" : "transparent" }} />
                        ))}
                      </div>
                    </div>
                    <p style={{ color: "rgba(240,240,255,0.5)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem", fontWeight: 300 }}>{r.comment}</p>
                  </div>
                ))}
              </motion.div>
            )}
            {tab === "shipping" && (
              <motion.div key="ship" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="max-w-2xl space-y-4">
                {[
                  { label: "Standard Shipping", info: "5-7 business days · Free over $500" },
                  { label: "Express Delivery", info: "1-2 business days · $25" },
                  { label: "Overnight", info: "Next business day · $45" },
                  { label: "Returns", info: "30 days · Free for members" },
                ].map((s) => (
                  <div key={s.label} className="flex items-center justify-between py-4 border-b" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                    <p style={{ color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.875rem" }}>{s.label}</p>
                    <p style={{ color: "rgba(240,240,255,0.4)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem" }}>{s.info}</p>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Related products */}
        <div>
          <h2 className="mb-8" style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontSize: "clamp(1.5rem, 3vw, 2rem)", fontWeight: 700 }}>
            You May Also Covet
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {related.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
