import { useState, useEffect, useRef } from "react";
import { Link } from "react-router";
import { motion, useScroll, useTransform, AnimatePresence } from "motion/react";
import { ArrowRight, Star, Zap, Shield, Truck, RotateCcw, ChevronDown, Play } from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import { products, categories, testimonials } from "../data/products";

function MeshBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* Animated gradient orbs */}
      <motion.div
        animate={{ x: [0, 60, -30, 0], y: [0, -40, 60, 0], scale: [1, 1.2, 0.9, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full opacity-25"
        style={{ background: "radial-gradient(circle, #7c3aed 0%, transparent 70%)", filter: "blur(60px)" }}
      />
      <motion.div
        animate={{ x: [0, -80, 40, 0], y: [0, 60, -50, 0], scale: [1, 0.8, 1.3, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut", delay: 3 }}
        className="absolute -top-20 right-0 w-[500px] h-[500px] rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, #06b6d4 0%, transparent 70%)", filter: "blur(60px)" }}
      />
      <motion.div
        animate={{ x: [0, 40, -60, 0], y: [0, -30, 40, 0], scale: [1, 1.1, 0.85, 1] }}
        transition={{ duration: 15, repeat: Infinity, ease: "easeInOut", delay: 6 }}
        className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full opacity-20"
        style={{ background: "radial-gradient(circle, #a855f7 0%, transparent 70%)", filter: "blur(50px)" }}
      />
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
    </div>
  );
}

function HeroSection() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);

  const floatingProducts = [
    { image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=300&h=300&fit=crop&auto=format", delay: 0, x: -180, yOffset: 20 },
    { image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=300&h=300&fit=crop&auto=format", delay: 0.4, x: 180, yOffset: -20 },
    { image: "https://images.unsplash.com/photo-1541643600914-78b084683702?w=300&h=300&fit=crop&auto=format", delay: 0.8, x: 0, yOffset: 60 },
  ];

  return (
    <section ref={ref} className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <MeshBackground />

      <motion.div style={{ y, opacity }} className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full mb-8"
          style={{ background: "rgba(124,58,237,0.12)", border: "1px solid rgba(124,58,237,0.3)" }}
        >
          <Zap className="w-3 h-3" style={{ color: "#a855f7" }} />
          <span
            className="text-xs tracking-widest uppercase"
            style={{ color: "#a855f7", fontFamily: "'DM Mono', monospace" }}
          >
            New season arrivals — up to 40% off
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="mb-6 leading-[1.05]"
          style={{
            fontFamily: "'Playfair Display', serif",
            fontSize: "clamp(3rem, 8vw, 7rem)",
            fontWeight: 700,
            color: "#f0f0ff",
          }}
        >
          Wear What
          <br />
          <span
            style={{
              background: "linear-gradient(135deg, #7c3aed 0%, #a855f7 40%, #06b6d4 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
            }}
          >
            The World Envies
          </span>
        </motion.h1>

        {/* Subline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mb-10 mx-auto max-w-xl leading-relaxed"
          style={{ color: "rgba(240,240,255,0.5)", fontFamily: "'DM Sans', sans-serif", fontSize: "1.125rem", fontWeight: 300 }}
        >
          Viora curates the rarest luxury pieces from the world's most coveted brands —
          delivered to your door with obsessive care.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16"
        >
          <Link
            to="/products"
            className="flex items-center gap-2.5 px-8 py-3.5 rounded-full text-white font-medium transition-all duration-300 hover:scale-105 hover:shadow-2xl"
            style={{
              background: "linear-gradient(135deg, #7c3aed, #a855f7)",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.95rem",
              boxShadow: "0 8px 30px rgba(124,58,237,0.4)",
            }}
          >
            Shop New Season
            <ArrowRight className="w-4 h-4" />
          </Link>
          <button
            className="flex items-center gap-2 px-8 py-3.5 rounded-full font-medium transition-all duration-300 hover:bg-white/5"
            style={{
              border: "1px solid rgba(255,255,255,0.15)",
              color: "rgba(240,240,255,0.8)",
              fontFamily: "'DM Sans', sans-serif",
              fontSize: "0.95rem",
            }}
          >
            <Play className="w-3.5 h-3.5" />
            Watch Film
          </button>
        </motion.div>

        {/* Floating product images */}
        <div className="relative h-24 hidden md:block">
          {floatingProducts.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [p.yOffset, p.yOffset - 12, p.yOffset],
              }}
              transition={{
                opacity: { delay: 0.6 + p.delay, duration: 0.5 },
                scale: { delay: 0.6 + p.delay, duration: 0.5 },
                y: { duration: 4 + i, repeat: Infinity, ease: "easeInOut", delay: p.delay },
              }}
              className="absolute top-0 rounded-2xl overflow-hidden shadow-2xl"
              style={{
                left: `calc(50% + ${p.x}px - 48px)`,
                width: 96,
                height: 96,
                border: "1px solid rgba(124,58,237,0.3)",
                boxShadow: "0 20px 40px rgba(0,0,0,0.5)",
              }}
            >
              <img src={p.image} alt="" className="w-full h-full object-cover" />
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Stats bar */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.8 }}
        className="absolute bottom-10 left-0 right-0 flex justify-center"
      >
        <div
          className="flex items-center gap-8 px-8 py-4 rounded-2xl"
          style={{
            background: "rgba(14,14,26,0.8)",
            border: "1px solid rgba(124,58,237,0.15)",
            backdropFilter: "blur(20px)",
          }}
        >
          {[
            { value: "120K+", label: "Happy Clients" },
            { value: "8,400+", label: "Luxury Items" },
            { value: "190+", label: "Premium Brands" },
            { value: "4.97", label: "Avg. Rating" },
          ].map((stat, i) => (
            <div key={i} className="text-center">
              <div
                style={{
                  fontFamily: "'Playfair Display', serif",
                  fontWeight: 700,
                  fontSize: "1.25rem",
                  background: "linear-gradient(135deg, #7c3aed, #06b6d4)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                {stat.value}
              </div>
              <div
                style={{ color: "rgba(240,240,255,0.4)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.7rem" }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 6, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-4 right-8 flex flex-col items-center gap-1"
        style={{ color: "rgba(240,240,255,0.25)" }}
      >
        <ChevronDown className="w-4 h-4" />
      </motion.div>
    </section>
  );
}

function TrendingSection() {
  const trending = products.slice(0, 4);
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <p className="mb-2 text-xs uppercase tracking-widest" style={{ color: "#a855f7", fontFamily: "'DM Mono', monospace" }}>
              ✦ Trending Now
            </p>
            <h2 style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 700 }}>
              This Season's
              <br />
              Most Coveted
            </h2>
          </div>
          <Link
            to="/products"
            className="hidden md:flex items-center gap-2 text-sm transition-colors duration-200 hover:text-purple-400"
            style={{ color: "rgba(240,240,255,0.5)", fontFamily: "'DM Sans', sans-serif" }}
          >
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
          {trending.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

function CategoriesSection() {
  return (
    <section className="py-24 px-6" style={{ background: "rgba(10,10,22,0.5)" }}>
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="mb-2 text-xs uppercase tracking-widest" style={{ color: "#a855f7", fontFamily: "'DM Mono', monospace" }}>
            ✦ Explore By Category
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 700 }}>
            Shop the World
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
            >
              <Link
                to={`/products?cat=${cat.name.toLowerCase()}`}
                className="relative block rounded-2xl overflow-hidden group aspect-square"
                style={{ boxShadow: "0 8px 30px rgba(0,0,0,0.4)" }}
              >
                <img
                  src={cat.image}
                  alt={cat.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0"
                  style={{ background: "linear-gradient(to top, rgba(6,6,15,0.9) 0%, rgba(6,6,15,0.2) 60%, transparent 100%)" }}
                />
                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <h3
                    style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontWeight: 600, fontSize: "1.2rem" }}
                  >
                    {cat.name}
                  </h3>
                  <p style={{ color: "rgba(240,240,255,0.5)", fontFamily: "'DM Mono', monospace", fontSize: "0.7rem" }}>
                    {cat.count} products
                  </p>
                </div>
                <div
                  className="absolute top-3 right-3 px-2 py-1 rounded-full text-xs opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7)", color: "#fff", fontFamily: "'DM Mono', monospace" }}
                >
                  Shop →
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedBanner() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl"
          style={{ minHeight: 500 }}
        >
          <img
            src="https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=1400&h=600&fit=crop&auto=format"
            alt="Featured collection"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ background: "linear-gradient(105deg, rgba(6,6,15,0.95) 0%, rgba(124,58,237,0.3) 50%, rgba(6,6,15,0.7) 100%)" }}
          />

          {/* Animated orb */}
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.3, 0.5, 0.3] }}
            transition={{ duration: 6, repeat: Infinity }}
            className="absolute right-20 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full"
            style={{ background: "radial-gradient(circle, rgba(168,85,247,0.6), transparent)", filter: "blur(30px)" }}
          />

          <div className="relative z-10 p-12 md:p-16 max-w-xl">
            <p className="mb-3 text-xs uppercase tracking-widest" style={{ color: "#a855f7", fontFamily: "'DM Mono', monospace" }}>
              ✦ Featured Collection
            </p>
            <h2
              className="mb-4 leading-tight"
              style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700 }}
            >
              The Obsidian
              <br />
              Winter Edit
            </h2>
            <p
              className="mb-8 leading-relaxed"
              style={{ color: "rgba(240,240,255,0.55)", fontFamily: "'DM Sans', sans-serif", fontSize: "1rem", fontWeight: 300 }}
            >
              Our most exclusive curation yet. Sixty-four pieces chosen for their extraordinary
              craftsmanship, each telling a story of exceptional artistry.
            </p>
            <Link
              to="/products"
              className="inline-flex items-center gap-2.5 px-7 py-3 rounded-full text-white font-medium transition-all duration-300 hover:scale-105 hover:shadow-2xl"
              style={{
                background: "linear-gradient(135deg, #7c3aed, #a855f7)",
                fontFamily: "'DM Sans', sans-serif",
                boxShadow: "0 8px 30px rgba(124,58,237,0.4)",
              }}
            >
              Discover the Edit
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setActive((a) => (a + 1) % testimonials.length), 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 px-6" style={{ background: "rgba(10,10,22,0.5)" }}>
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-14"
        >
          <p className="mb-2 text-xs uppercase tracking-widest" style={{ color: "#a855f7", fontFamily: "'DM Mono', monospace" }}>
            ✦ Client Stories
          </p>
          <h2 style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 700 }}>
            Worn by Those Who Know
          </h2>
        </motion.div>

        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="relative p-8 md:p-12 rounded-3xl mb-8"
            style={{
              background: "rgba(14,14,26,0.8)",
              border: "1px solid rgba(124,58,237,0.15)",
              backdropFilter: "blur(20px)",
            }}
          >
            <div className="flex justify-center mb-4">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star key={s} className="w-4 h-4 fill-current" style={{ color: "#f59e0b" }} />
              ))}
            </div>
            <blockquote
              className="mb-6 italic leading-relaxed"
              style={{ fontFamily: "'Playfair Display', serif", color: "rgba(240,240,255,0.85)", fontSize: "clamp(1rem, 2vw, 1.25rem)", fontWeight: 400 }}
            >
              "{testimonials[active].quote}"
            </blockquote>
            <div className="flex items-center justify-center gap-3">
              <img
                src={testimonials[active].avatar}
                alt={testimonials[active].name}
                className="w-10 h-10 rounded-full object-cover"
                style={{ border: "2px solid rgba(124,58,237,0.4)" }}
              />
              <div className="text-left">
                <p style={{ color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.875rem" }}>
                  {testimonials[active].name}
                </p>
                <p style={{ color: "rgba(240,240,255,0.4)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem" }}>
                  {testimonials[active].role}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-center gap-2">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className="transition-all duration-300 rounded-full"
              style={{
                width: i === active ? 24 : 6,
                height: 6,
                background: i === active ? "linear-gradient(90deg, #7c3aed, #a855f7)" : "rgba(255,255,255,0.15)",
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function NewsletterSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative overflow-hidden rounded-3xl p-12 md:p-16 text-center"
          style={{
            background: "linear-gradient(135deg, rgba(124,58,237,0.2) 0%, rgba(6,182,212,0.1) 100%)",
            border: "1px solid rgba(124,58,237,0.2)",
            backdropFilter: "blur(20px)",
          }}
        >
          {/* Background orbs */}
          <div className="absolute inset-0 overflow-hidden rounded-3xl">
            <div className="absolute -top-10 -left-10 w-60 h-60 rounded-full opacity-30" style={{ background: "radial-gradient(circle, #7c3aed, transparent)", filter: "blur(40px)" }} />
            <div className="absolute -bottom-10 -right-10 w-60 h-60 rounded-full opacity-20" style={{ background: "radial-gradient(circle, #06b6d4, transparent)", filter: "blur(40px)" }} />
          </div>

          <div className="relative z-10">
            <p className="mb-3 text-xs uppercase tracking-widest" style={{ color: "#a855f7", fontFamily: "'DM Mono', monospace" }}>
              ✦ Stay in the Loop
            </p>
            <h2
              className="mb-4"
              style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 700 }}
            >
              First Access to
              <br />
              the Extraordinary
            </h2>
            <p
              className="mb-8 max-w-md mx-auto"
              style={{ color: "rgba(240,240,255,0.5)", fontFamily: "'DM Sans', sans-serif", fontWeight: 300 }}
            >
              Join 80,000+ connoisseurs who receive early access to drops, private sales, and editorial dispatches.
            </p>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 px-5 py-3 rounded-full outline-none text-sm"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(124,58,237,0.3)",
                    color: "#f0f0ff",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                />
                <button
                  type="submit"
                  className="px-7 py-3 rounded-full font-medium text-white transition-all duration-300 hover:scale-105 hover:shadow-xl whitespace-nowrap"
                  style={{
                    background: "linear-gradient(135deg, #7c3aed, #a855f7)",
                    fontFamily: "'DM Sans', sans-serif",
                    boxShadow: "0 8px 24px rgba(124,58,237,0.4)",
                  }}
                >
                  Get Access
                </button>
              </form>
            ) : (
              <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                <p style={{ color: "#a855f7", fontFamily: "'Playfair Display', serif", fontSize: "1.1rem" }}>
                  ✦ Welcome to the circle, {email.split("@")[0]}.
                </p>
              </motion.div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function PerksBar() {
  const perks = [
    { icon: Truck, label: "Free Shipping", sub: "On orders over $500" },
    { icon: RotateCcw, label: "Easy Returns", sub: "30-day hassle-free" },
    { icon: Shield, label: "Authenticity", sub: "100% guaranteed" },
    { icon: Zap, label: "Express Delivery", sub: "Next business day" },
  ];
  return (
    <div
      className="py-10 px-6"
      style={{ borderTop: "1px solid rgba(124,58,237,0.08)", borderBottom: "1px solid rgba(124,58,237,0.08)" }}
    >
      <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
        {perks.map(({ icon: Icon, label, sub }, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="flex items-center gap-4"
          >
            <div
              className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
              style={{ background: "rgba(124,58,237,0.12)", border: "1px solid rgba(124,58,237,0.2)" }}
            >
              <Icon className="w-4.5 h-4.5" style={{ color: "#a855f7" }} />
            </div>
            <div>
              <p style={{ color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.875rem" }}>{label}</p>
              <p style={{ color: "rgba(240,240,255,0.35)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.75rem" }}>{sub}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function Landing() {
  return (
    <div>
      <HeroSection />
      <PerksBar />
      <TrendingSection />
      <CategoriesSection />
      <FeaturedBanner />
      <div className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-end justify-between mb-12"
          >
            <div>
              <p className="mb-2 text-xs uppercase tracking-widest" style={{ color: "#a855f7", fontFamily: "'DM Mono', monospace" }}>
                ✦ Just Arrived
              </p>
              <h2 style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontSize: "clamp(1.8rem, 4vw, 2.8rem)", fontWeight: 700 }}>
                Fresh Obsessions
              </h2>
            </div>
            <Link
              to="/products"
              className="hidden md:flex items-center gap-2 text-sm transition-colors duration-200 hover:text-purple-400"
              style={{ color: "rgba(240,240,255,0.5)", fontFamily: "'DM Sans', sans-serif" }}
            >
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
            {products.slice(4).map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        </div>
      </div>
      <TestimonialsSection />
      <NewsletterSection />
    </div>
  );
}
