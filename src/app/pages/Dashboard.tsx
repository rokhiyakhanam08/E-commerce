import { useState } from "react";
import { Link } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { User, Package, Heart, Settings, Bell, CreditCard, MapPin, ChevronRight, Star, Edit3, LogOut, TrendingUp, Award, Shield } from "lucide-react";
import { products } from "../data/products";

const tabs = [
  { id: "profile", label: "Profile", icon: User },
  { id: "orders", label: "Orders", icon: Package },
  { id: "wishlist", label: "Wishlist", icon: Heart },
  { id: "settings", label: "Settings", icon: Settings },
];

const orders = [
  { id: "VIO-28841", date: "Nov 12, 2025", status: "Delivered", items: 3, total: 4210, product: products[0] },
  { id: "VIO-27390", date: "Oct 28, 2025", status: "In Transit", items: 1, total: 680, product: products[2] },
  { id: "VIO-26105", date: "Sep 15, 2025", status: "Delivered", items: 2, total: 1870, product: products[1] },
  { id: "VIO-24933", date: "Aug 02, 2025", status: "Delivered", items: 1, total: 3200, product: products[4] },
];

const statusColors: Record<string, { bg: string; text: string; border: string }> = {
  Delivered: { bg: "rgba(16,185,129,0.1)", text: "#10b981", border: "rgba(16,185,129,0.3)" },
  "In Transit": { bg: "rgba(245,158,11,0.1)", text: "#f59e0b", border: "rgba(245,158,11,0.3)" },
  Processing: { bg: "rgba(124,58,237,0.1)", text: "#a855f7", border: "rgba(124,58,237,0.3)" },
};

export function Dashboard() {
  const [activeTab, setActiveTab] = useState("profile");
  const [wishlist, setWishlist] = useState(products.slice(0, 4));
  const [editMode, setEditMode] = useState(false);
  const [profile, setProfile] = useState({ firstName: "Sophia", lastName: "Marchetti", email: "sophia@example.com", phone: "+44 7911 123456", avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=200&h=200&fit=crop&auto=format" });

  return (
    <div className="min-h-screen pt-24 pb-16" style={{ background: "#06060f" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10 flex items-center justify-between">
          <div>
            <p className="mb-1 text-xs uppercase tracking-widest" style={{ color: "#a855f7", fontFamily: "'DM Mono', monospace" }}>✦ My Account</p>
            <h1 style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontSize: "clamp(2rem, 4vw, 2.8rem)", fontWeight: 700 }}>
              Welcome back, {profile.firstName}.
            </h1>
          </div>
          <div
            className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full"
            style={{ background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.25)" }}
          >
            <Award className="w-3.5 h-3.5" style={{ color: "#a855f7" }} />
            <span style={{ color: "#a855f7", fontFamily: "'DM Mono', monospace", fontSize: "0.7rem" }}>Platinum Member</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="lg:col-span-1">
            {/* Avatar card */}
            <div
              className="p-5 rounded-2xl mb-4 text-center"
              style={{ background: "rgba(14,14,26,0.9)", border: "1px solid rgba(124,58,237,0.15)" }}
            >
              <div className="relative inline-block mb-3">
                <img src={profile.avatar} alt={profile.firstName} className="w-16 h-16 rounded-full object-cover mx-auto" style={{ border: "2px solid rgba(124,58,237,0.4)" }} />
                <div className="absolute bottom-0 right-0 w-4 h-4 rounded-full" style={{ background: "#10b981", border: "2px solid #06060f" }} />
              </div>
              <p style={{ color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif", fontWeight: 600 }}>{profile.firstName} {profile.lastName}</p>
              <p style={{ color: "rgba(240,240,255,0.35)", fontFamily: "'DM Mono', monospace", fontSize: "0.7rem" }}>{profile.email}</p>
              <div className="mt-3 pt-3 border-t flex justify-around" style={{ borderColor: "rgba(255,255,255,0.06)" }}>
                {[{ value: "12", label: "Orders" }, { value: "4", label: "Wishlist" }, { value: "$18k", label: "Spent" }].map((s) => (
                  <div key={s.label} className="text-center">
                    <p style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontWeight: 700 }}>{s.value}</p>
                    <p style={{ color: "rgba(240,240,255,0.3)", fontFamily: "'DM Mono', monospace", fontSize: "0.62rem" }}>{s.label}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Nav */}
            <div className="space-y-1">
              {tabs.map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  onClick={() => setActiveTab(id)}
                  className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all"
                  style={{
                    background: activeTab === id ? "rgba(124,58,237,0.15)" : "transparent",
                    border: activeTab === id ? "1px solid rgba(124,58,237,0.25)" : "1px solid transparent",
                    color: activeTab === id ? "#a855f7" : "rgba(240,240,255,0.45)",
                    fontFamily: "'DM Sans', sans-serif",
                    fontSize: "0.875rem",
                  }}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                  {activeTab === id && <ChevronRight className="w-3.5 h-3.5 ml-auto" />}
                </button>
              ))}
              <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all hover:bg-red-500/5" style={{ color: "rgba(239,68,68,0.5)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.875rem" }}>
                <LogOut className="w-4 h-4" />
                Sign Out
              </button>
            </div>
          </motion.div>

          {/* Main content */}
          <div className="lg:col-span-3">
            <AnimatePresence mode="wait">
              {/* Profile */}
              {activeTab === "profile" && (
                <motion.div key="profile" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
                  {/* Stats cards */}
                  <div className="grid grid-cols-3 gap-4 mb-6">
                    {[
                      { icon: TrendingUp, label: "Total Spent", value: "$18,240" },
                      { icon: Package, label: "Total Orders", value: "12" },
                      { icon: Star, label: "Reviews Written", value: "7" },
                    ].map(({ icon: Icon, label, value }) => (
                      <div key={label} className="p-4 rounded-2xl" style={{ background: "rgba(14,14,26,0.9)", border: "1px solid rgba(124,58,237,0.12)" }}>
                        <Icon className="w-4 h-4 mb-3" style={{ color: "#a855f7" }} />
                        <p style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontWeight: 700, fontSize: "1.3rem" }}>{value}</p>
                        <p style={{ color: "rgba(240,240,255,0.35)", fontFamily: "'DM Mono', monospace", fontSize: "0.65rem" }}>{label}</p>
                      </div>
                    ))}
                  </div>

                  <div className="p-6 rounded-2xl" style={{ background: "rgba(14,14,26,0.9)", border: "1px solid rgba(124,58,237,0.12)" }}>
                    <div className="flex items-center justify-between mb-6">
                      <h2 style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontSize: "1.2rem", fontWeight: 700 }}>Personal Information</h2>
                      <button
                        onClick={() => setEditMode(!editMode)}
                        className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all hover:bg-white/5"
                        style={{ border: "1px solid rgba(255,255,255,0.08)", color: "rgba(240,240,255,0.5)", fontFamily: "'DM Sans', sans-serif" }}
                      >
                        <Edit3 className="w-3 h-3" /> {editMode ? "Save" : "Edit"}
                      </button>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      {[
                        { label: "First Name", value: profile.firstName, key: "firstName" },
                        { label: "Last Name", value: profile.lastName, key: "lastName" },
                        { label: "Email", value: profile.email, key: "email" },
                        { label: "Phone", value: profile.phone, key: "phone" },
                      ].map(({ label, value, key }) => (
                        <div key={key}>
                          <label style={{ color: "rgba(240,240,255,0.35)", fontFamily: "'DM Mono', monospace", fontSize: "0.65rem", textTransform: "uppercase", letterSpacing: "0.1em" }}>{label}</label>
                          {editMode ? (
                            <input
                              value={value}
                              onChange={(e) => setProfile({ ...profile, [key]: e.target.value })}
                              className="w-full mt-1.5 px-3 py-2 rounded-lg outline-none text-sm"
                              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(124,58,237,0.25)", color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif" }}
                            />
                          ) : (
                            <p className="mt-1.5" style={{ color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif", fontSize: "0.9rem" }}>{value}</p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Orders */}
              {activeTab === "orders" && (
                <motion.div key="orders" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="space-y-4">
                  <h2 style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontSize: "1.3rem", fontWeight: 700, marginBottom: 4 }}>Order History</h2>
                  {orders.map((order) => {
                    const s = statusColors[order.status] || statusColors.Processing;
                    return (
                      <div key={order.id} className="p-5 rounded-2xl flex items-center gap-4" style={{ background: "rgba(14,14,26,0.9)", border: "1px solid rgba(124,58,237,0.1)" }}>
                        <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                          <img src={order.product.image} alt="" className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-start justify-between gap-2">
                            <p style={{ color: "#f0f0ff", fontFamily: "'DM Mono', monospace", fontSize: "0.8rem" }}>{order.id}</p>
                            <span className="px-2.5 py-0.5 rounded-full text-xs" style={{ background: s.bg, border: `1px solid ${s.border}`, color: s.text, fontFamily: "'DM Mono', monospace", whiteSpace: "nowrap" }}>
                              {order.status}
                            </span>
                          </div>
                          <p style={{ color: "rgba(240,240,255,0.35)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.78rem", marginTop: 2 }}>{order.date} · {order.items} item{order.items > 1 ? "s" : ""}</p>
                          <p style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontWeight: 700, marginTop: 4 }}>${order.total.toLocaleString()}</p>
                        </div>
                        <ChevronRight className="w-4 h-4 flex-shrink-0" style={{ color: "rgba(240,240,255,0.25)" }} />
                      </div>
                    );
                  })}
                </motion.div>
              )}

              {/* Wishlist */}
              {activeTab === "wishlist" && (
                <motion.div key="wishlist" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }}>
                  <h2 className="mb-6" style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontSize: "1.3rem", fontWeight: 700 }}>Saved Items</h2>
                  <div className="grid grid-cols-2 gap-4">
                    {wishlist.map((product) => (
                      <div key={product.id} className="flex gap-3 p-3 rounded-2xl" style={{ background: "rgba(14,14,26,0.9)", border: "1px solid rgba(124,58,237,0.1)" }}>
                        <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0">
                          <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p style={{ color: "#7c3aed", fontFamily: "'DM Mono', monospace", fontSize: "0.62rem", textTransform: "uppercase" }}>{product.brand}</p>
                          <p className="mt-0.5 line-clamp-2" style={{ color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.8rem" }}>{product.name}</p>
                          <p className="mt-1" style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontWeight: 700 }}>${product.price.toLocaleString()}</p>
                          <div className="flex gap-2 mt-2">
                            <Link to={`/products/${product.id}`} className="px-3 py-1 rounded-lg text-xs text-white" style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7)", fontFamily: "'DM Sans', sans-serif" }}>Add to bag</Link>
                            <button onClick={() => setWishlist(wishlist.filter((p) => p.id !== product.id))} className="px-2 py-1 rounded-lg text-xs transition-all hover:bg-red-500/10" style={{ border: "1px solid rgba(255,255,255,0.06)", color: "rgba(239,68,68,0.5)", fontFamily: "'DM Sans', sans-serif" }}>Remove</button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Settings */}
              {activeTab === "settings" && (
                <motion.div key="settings" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="space-y-4">
                  <h2 className="mb-2" style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontSize: "1.3rem", fontWeight: 700 }}>Settings</h2>

                  {[
                    { icon: Bell, title: "Notifications", sub: "Manage email and push alerts", toggle: true },
                    { icon: CreditCard, title: "Payment Methods", sub: "Visa •••• 4242", toggle: false },
                    { icon: MapPin, title: "Saved Addresses", sub: "2 addresses saved", toggle: false },
                    { icon: Shield, title: "Privacy", sub: "Manage your data and visibility", toggle: false },
                  ].map(({ icon: Icon, title, sub, toggle }) => (
                    <div key={title} className="flex items-center justify-between p-5 rounded-2xl" style={{ background: "rgba(14,14,26,0.9)", border: "1px solid rgba(124,58,237,0.1)" }}>
                      <div className="flex items-center gap-4">
                        <div className="w-9 h-9 rounded-xl flex items-center justify-center" style={{ background: "rgba(124,58,237,0.1)", border: "1px solid rgba(124,58,237,0.2)" }}>
                          <Icon className="w-4 h-4" style={{ color: "#a855f7" }} />
                        </div>
                        <div>
                          <p style={{ color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.9rem" }}>{title}</p>
                          <p style={{ color: "rgba(240,240,255,0.35)", fontFamily: "'DM Mono', monospace", fontSize: "0.68rem" }}>{sub}</p>
                        </div>
                      </div>
                      {toggle ? (
                        <div className="w-11 h-6 rounded-full p-0.5 cursor-pointer" style={{ background: "linear-gradient(135deg, #7c3aed, #a855f7)" }}>
                          <div className="w-5 h-5 rounded-full ml-auto" style={{ background: "#fff" }} />
                        </div>
                      ) : (
                        <ChevronRight className="w-4 h-4" style={{ color: "rgba(240,240,255,0.25)" }} />
                      )}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

