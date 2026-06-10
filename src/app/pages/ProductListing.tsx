import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Search, SlidersHorizontal, ChevronDown, X, Grid3X3, LayoutList } from "lucide-react";
import { ProductCard } from "../components/ProductCard";
import { products } from "../data/products";

const sortOptions = ["Featured", "Newest", "Price: Low to High", "Price: High to Low", "Top Rated"];
const priceRanges = ["All", "Under $500", "$500 – $1,000", "$1,000 – $3,000", "$3,000+"];
const brandOptions = ["All Brands", "Auris", "Maison De", "Luneva", "Elixir Noir", "Atelier M", "Forma", "Corda", "Lumis"];
const categoryOptions = ["All", "Watches", "Bags", "Eyewear", "Fragrance", "Clothing", "Jewelry", "Shoes", "Home"];

export function ProductListing() {
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("Featured");
  const [priceRange, setPriceRange] = useState("All");
  const [category, setCategory] = useState("All");
  const [brand, setBrand] = useState("All Brands");
  const [showFilters, setShowFilters] = useState(false);
  const [gridView, setGridView] = useState(true);
  const [sortOpen, setSortOpen] = useState(false);

  const allProducts = [...products, ...products.map((p, i) => ({ ...p, id: p.id + 100 + i, name: p.name + " II" }))];

  const filtered = useMemo(() => {
    let res = allProducts;
    if (search) res = res.filter((p) => p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase()));
    if (category !== "All") res = res.filter((p) => p.category === category);
    if (brand !== "All Brands") res = res.filter((p) => p.brand === brand);
    if (priceRange === "Under $500") res = res.filter((p) => p.price < 500);
    else if (priceRange === "$500 – $1,000") res = res.filter((p) => p.price >= 500 && p.price <= 1000);
    else if (priceRange === "$1,000 – $3,000") res = res.filter((p) => p.price > 1000 && p.price <= 3000);
    else if (priceRange === "$3,000+") res = res.filter((p) => p.price > 3000);
    if (sort === "Price: Low to High") res = [...res].sort((a, b) => a.price - b.price);
    else if (sort === "Price: High to Low") res = [...res].sort((a, b) => b.price - a.price);
    else if (sort === "Top Rated") res = [...res].sort((a, b) => b.rating - a.rating);
    return res;
  }, [search, sort, priceRange, category, brand]);

  const activeFilters = [
    ...(category !== "All" ? [{ label: category, clear: () => setCategory("All") }] : []),
    ...(brand !== "All Brands" ? [{ label: brand, clear: () => setBrand("All Brands") }] : []),
    ...(priceRange !== "All" ? [{ label: priceRange, clear: () => setPriceRange("All") }] : []),
  ];

  return (
    <div className="min-h-screen pt-24 pb-16" style={{ background: "#06060f" }}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <p className="mb-1 text-xs uppercase tracking-widest" style={{ color: "#a855f7", fontFamily: "'DM Mono', monospace" }}>✦ The Collection</p>
          <h1 style={{ fontFamily: "'Playfair Display', serif", color: "#f0f0ff", fontSize: "clamp(2rem, 5vw, 3.5rem)", fontWeight: 700 }}>
            All Products
          </h1>
          <p style={{ color: "rgba(240,240,255,0.4)", fontFamily: "'DM Sans', sans-serif", marginTop: 4 }}>
            {filtered.length} extraordinary pieces
          </p>
        </motion.div>

        {/* Toolbar */}
        <div className="flex flex-col lg:flex-row gap-4 mb-6">
          {/* Search */}
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4" style={{ color: "rgba(240,240,255,0.35)" }} />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search products, brands..."
              className="w-full pl-11 pr-4 py-3 rounded-xl outline-none text-sm transition-all"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(124,58,237,0.15)", color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif" }}
            />
          </div>

          <div className="flex items-center gap-3">
            {/* Filter toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm transition-all hover:bg-white/5"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(124,58,237,0.15)", color: showFilters ? "#a855f7" : "rgba(240,240,255,0.6)", fontFamily: "'DM Sans', sans-serif" }}
            >
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>

            {/* Sort */}
            <div className="relative">
              <button
                onClick={() => setSortOpen(!sortOpen)}
                className="flex items-center gap-2 px-5 py-3 rounded-xl text-sm transition-all hover:bg-white/5"
                style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(124,58,237,0.15)", color: "rgba(240,240,255,0.6)", fontFamily: "'DM Sans', sans-serif", whiteSpace: "nowrap" }}
              >
                {sort} <ChevronDown className="w-3.5 h-3.5" />
              </button>
              <AnimatePresence>
                {sortOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    className="absolute right-0 top-full mt-2 z-30 min-w-48 rounded-xl overflow-hidden py-1"
                    style={{ background: "#0e0e1a", border: "1px solid rgba(124,58,237,0.2)", boxShadow: "0 20px 40px rgba(0,0,0,0.5)" }}
                  >
                    {sortOptions.map((opt) => (
                      <button
                        key={opt}
                        onClick={() => { setSort(opt); setSortOpen(false); }}
                        className="w-full px-4 py-2.5 text-left text-sm transition-colors hover:bg-white/5"
                        style={{ color: opt === sort ? "#a855f7" : "rgba(240,240,255,0.6)", fontFamily: "'DM Sans', sans-serif" }}
                      >
                        {opt}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Grid toggle */}
            <div className="flex rounded-xl overflow-hidden" style={{ border: "1px solid rgba(124,58,237,0.15)" }}>
              <button onClick={() => setGridView(true)} className="px-3 py-3 transition-all" style={{ background: gridView ? "rgba(124,58,237,0.2)" : "rgba(255,255,255,0.03)", color: gridView ? "#a855f7" : "rgba(240,240,255,0.4)" }}>
                <Grid3X3 className="w-4 h-4" />
              </button>
              <button onClick={() => setGridView(false)} className="px-3 py-3 transition-all" style={{ background: !gridView ? "rgba(124,58,237,0.2)" : "rgba(255,255,255,0.03)", color: !gridView ? "#a855f7" : "rgba(240,240,255,0.4)" }}>
                <LayoutList className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Filter panel */}
        <AnimatePresence>
          {showFilters && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="overflow-hidden mb-6"
            >
              <div className="p-5 rounded-2xl grid grid-cols-1 md:grid-cols-3 gap-6" style={{ background: "rgba(14,14,26,0.8)", border: "1px solid rgba(124,58,237,0.15)" }}>
                {/* Category */}
                <div>
                  <label className="block mb-3 text-xs uppercase tracking-widest" style={{ color: "rgba(240,240,255,0.35)", fontFamily: "'DM Mono', monospace" }}>Category</label>
                  <div className="flex flex-wrap gap-2">
                    {categoryOptions.map((c) => (
                      <button
                        key={c}
                        onClick={() => setCategory(c)}
                        className="px-3 py-1.5 rounded-full text-xs transition-all"
                        style={{ background: c === category ? "rgba(124,58,237,0.25)" : "rgba(255,255,255,0.04)", border: c === category ? "1px solid rgba(124,58,237,0.5)" : "1px solid rgba(255,255,255,0.06)", color: c === category ? "#a855f7" : "rgba(240,240,255,0.45)", fontFamily: "'DM Sans', sans-serif" }}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>
                {/* Price */}
                <div>
                  <label className="block mb-3 text-xs uppercase tracking-widest" style={{ color: "rgba(240,240,255,0.35)", fontFamily: "'DM Mono', monospace" }}>Price Range</label>
                  <div className="flex flex-wrap gap-2">
                    {priceRanges.map((p) => (
                      <button
                        key={p}
                        onClick={() => setPriceRange(p)}
                        className="px-3 py-1.5 rounded-full text-xs transition-all"
                        style={{ background: p === priceRange ? "rgba(124,58,237,0.25)" : "rgba(255,255,255,0.04)", border: p === priceRange ? "1px solid rgba(124,58,237,0.5)" : "1px solid rgba(255,255,255,0.06)", color: p === priceRange ? "#a855f7" : "rgba(240,240,255,0.45)", fontFamily: "'DM Sans', sans-serif" }}
                      >
                        {p}
                      </button>
                    ))}
                  </div>
                </div>
                {/* Brand */}
                <div>
                  <label className="block mb-3 text-xs uppercase tracking-widest" style={{ color: "rgba(240,240,255,0.35)", fontFamily: "'DM Mono', monospace" }}>Brand</label>
                  <div className="flex flex-wrap gap-2">
                    {brandOptions.map((b) => (
                      <button
                        key={b}
                        onClick={() => setBrand(b)}
                        className="px-3 py-1.5 rounded-full text-xs transition-all"
                        style={{ background: b === brand ? "rgba(124,58,237,0.25)" : "rgba(255,255,255,0.04)", border: b === brand ? "1px solid rgba(124,58,237,0.5)" : "1px solid rgba(255,255,255,0.06)", color: b === brand ? "#a855f7" : "rgba(240,240,255,0.45)", fontFamily: "'DM Sans', sans-serif" }}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Active filters */}
        {activeFilters.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {activeFilters.map((f, i) => (
              <div key={i} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs" style={{ background: "rgba(124,58,237,0.15)", border: "1px solid rgba(124,58,237,0.3)", color: "#a855f7", fontFamily: "'DM Sans', sans-serif" }}>
                {f.label}
                <button onClick={f.clear}><X className="w-3 h-3" /></button>
              </div>
            ))}
          </div>
        )}

        {/* Grid */}
        <div className={gridView ? "grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5" : "flex flex-col gap-4"}>
          {filtered.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-24">
            <p style={{ fontFamily: "'Playfair Display', serif", color: "rgba(240,240,255,0.3)", fontSize: "1.5rem" }}>No results found</p>
            <p style={{ color: "rgba(240,240,255,0.2)", fontFamily: "'DM Sans', sans-serif", marginTop: 8 }}>Try adjusting your filters</p>
          </div>
        )}
      </div>
    </div>
  );
}
