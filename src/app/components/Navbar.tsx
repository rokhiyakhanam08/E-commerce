import { useState, useEffect } from "react";
import { Link, useLocation } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingBag, Search, User, Menu, X, Sparkles } from "lucide-react";

interface NavbarProps {
  cartCount?: number;
}

export function Navbar({ cartCount = 0 }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { href: "/products", label: "Shop" },
    { href: "/products?cat=new", label: "New Arrivals" },
    { href: "/products?cat=sale", label: "Sale" },
    { href: "/products?cat=brand", label: "Brands" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "py-3 backdrop-blur-2xl"
            : "py-5 bg-transparent"
        }`}
        style={{
          background: scrolled
            ? "rgba(6, 6, 15, 0.85)"
            : "transparent",
          borderBottom: scrolled ? "1px solid rgba(124,58,237,0.15)" : "none",
          boxShadow: scrolled ? "0 8px 40px rgba(0,0,0,0.4)" : "none",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center relative overflow-hidden"
              style={{ background: "linear-gradient(135deg, #7c3aed, #06b6d4)" }}
            >
              <Sparkles className="w-4 h-4 text-white relative z-10" />
            </div>
            <span
              className="text-white tracking-tight"
              style={{ fontFamily: "'Playfair Display', serif", fontSize: "1.35rem", fontWeight: 700 }}
            >
              viora
            </span>
          </Link>

          {/* Center nav */}
          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                to={link.href}
                className="text-sm transition-colors duration-200 relative group"
                style={{
                  color: location.pathname === link.href.split("?")[0] ? "#a855f7" : "rgba(240,240,255,0.6)",
                  fontFamily: "'DM Sans', sans-serif",
                  fontWeight: 400,
                }}
              >
                {link.label}
                <span
                  className="absolute -bottom-1 left-0 h-px transition-all duration-300 group-hover:w-full"
                  style={{
                    background: "linear-gradient(90deg, #7c3aed, #06b6d4)",
                    width: location.pathname === link.href.split("?")[0] ? "100%" : "0%",
                  }}
                />
              </Link>
            ))}
          </div>

          {/* Right icons */}
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSearchOpen(!searchOpen)}
              className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:bg-white/5"
              style={{ color: "rgba(240,240,255,0.7)" }}
            >
              <Search className="w-4.5 h-4.5" />
            </button>

            <Link
              to="/dashboard"
              className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:bg-white/5 hidden md:flex"
              style={{ color: "rgba(240,240,255,0.7)" }}
            >
              <User className="w-4.5 h-4.5" />
            </Link>

            <Link to="/cart" className="relative">
              <div
                className="w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:bg-white/5"
                style={{ color: "rgba(240,240,255,0.7)" }}
              >
                <ShoppingBag className="w-4.5 h-4.5" />
              </div>
              {cartCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1 -right-1 w-4.5 h-4.5 rounded-full text-white flex items-center justify-center"
                  style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7)", fontSize: "10px", fontWeight: 700 }}
                >
                  {cartCount}
                </motion.span>
              )}
            </Link>

            <button
              className="md:hidden w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 hover:bg-white/5"
              style={{ color: "rgba(240,240,255,0.7)" }}
              onClick={() => setMobileOpen(!mobileOpen)}
            >
              {mobileOpen ? <X className="w-4.5 h-4.5" /> : <Menu className="w-4.5 h-4.5" />}
            </button>
          </div>
        </div>

        {/* Search bar */}
        <AnimatePresence>
          {searchOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden"
            >
              <div className="max-w-7xl mx-auto px-6 py-3">
                <input
                  autoFocus
                  type="text"
                  placeholder="Search for products, brands..."
                  className="w-full px-4 py-2.5 rounded-xl outline-none text-sm transition-all"
                  style={{
                    background: "rgba(255,255,255,0.06)",
                    border: "1px solid rgba(124,58,237,0.3)",
                    color: "#f0f0ff",
                    fontFamily: "'DM Sans', sans-serif",
                  }}
                />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed inset-0 z-40 pt-20"
            style={{ background: "rgba(6,6,15,0.98)", backdropFilter: "blur(20px)" }}
          >
            <div className="px-6 py-8 flex flex-col gap-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <Link
                    to={link.href}
                    className="block py-2 border-b"
                    style={{
                      fontFamily: "'Playfair Display', serif",
                      fontSize: "1.5rem",
                      color: "#f0f0ff",
                      borderColor: "rgba(124,58,237,0.15)",
                    }}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
                <Link to="/login" className="block py-2" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(240,240,255,0.5)" }}>
                  Sign In
                </Link>
              </motion.div>
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35 }}>
                <Link to="/dashboard" className="block py-2" style={{ fontFamily: "'DM Sans', sans-serif", color: "rgba(240,240,255,0.5)" }}>
                  Dashboard
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
