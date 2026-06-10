import { useState } from "react";
import { Link } from "react-router";
import { motion } from "motion/react";
import { Heart, ShoppingBag, Star, Eye } from "lucide-react";

export interface Product {
  id: number;
  name: string;
  brand: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviews: number;
  image: string;
  badge?: string;
  category: string;
}

interface ProductCardProps {
  product: Product;
  index?: number;
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const [liked, setLiked] = useState(false);
  const [hovered, setHovered] = useState(false);
  const discount = product.originalPrice
    ? Math.round((1 - product.price / product.originalPrice) * 100)
    : null;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.07, ease: [0.22, 1, 0.36, 1] }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      style={{ perspective: "1000px" }}
    >
      <motion.div
        animate={{
          rotateY: hovered ? 2 : 0,
          rotateX: hovered ? -2 : 0,
          y: hovered ? -8 : 0,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 25 }}
        className="relative rounded-2xl overflow-hidden group"
        style={{
          background: "rgba(14,14,26,0.9)",
          border: "1px solid rgba(124,58,237,0.15)",
          boxShadow: hovered
            ? "0 24px 60px rgba(0,0,0,0.6), 0 0 40px rgba(124,58,237,0.15)"
            : "0 4px 20px rgba(0,0,0,0.3)",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Image container */}
        <div className="relative overflow-hidden aspect-square">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />

          {/* Gradient overlay */}
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              background: "linear-gradient(to top, rgba(6,6,15,0.8) 0%, transparent 60%)",
              opacity: hovered ? 1 : 0.4,
            }}
          />

          {/* Badge */}
          {product.badge && (
            <div
              className="absolute top-3 left-3 px-2.5 py-1 rounded-full text-xs font-semibold"
              style={{
                background: product.badge === "Sale" ? "rgba(239,68,68,0.9)" : "linear-gradient(135deg, #7c3aed, #a855f7)",
                color: "#fff",
                fontFamily: "'DM Mono', monospace",
                fontSize: "0.65rem",
                backdropFilter: "blur(8px)",
              }}
            >
              {product.badge === "Sale" && discount ? `-${discount}%` : product.badge}
            </div>
          )}

          {/* Action buttons */}
          <div className="absolute top-3 right-3 flex flex-col gap-2">
            <motion.button
              animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : 10 }}
              transition={{ duration: 0.2 }}
              onClick={() => setLiked(!liked)}
              className="w-8 h-8 rounded-full flex items-center justify-center transition-all"
              style={{
                background: liked ? "rgba(168,85,247,0.9)" : "rgba(6,6,15,0.7)",
                border: "1px solid rgba(255,255,255,0.1)",
                backdropFilter: "blur(8px)",
                color: liked ? "#fff" : "rgba(240,240,255,0.7)",
              }}
            >
              <Heart className={`w-3.5 h-3.5 ${liked ? "fill-current" : ""}`} />
            </motion.button>
            <motion.div
              animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : 10 }}
              transition={{ duration: 0.2, delay: 0.05 }}
            >
              <Link
                to={`/products/${product.id}`}
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{
                  background: "rgba(6,6,15,0.7)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  backdropFilter: "blur(8px)",
                  color: "rgba(240,240,255,0.7)",
                }}
              >
                <Eye className="w-3.5 h-3.5" />
              </Link>
            </motion.div>
          </div>

          {/* Quick add */}
          <motion.div
            animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 20 }}
            transition={{ duration: 0.25 }}
            className="absolute bottom-3 left-3 right-3"
          >
            <Link
              to={`/products/${product.id}`}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-medium transition-all duration-200"
              style={{
                background: "linear-gradient(135deg, #7c3aed, #a855f7)",
                color: "#fff",
                fontFamily: "'DM Sans', sans-serif",
                backdropFilter: "blur(8px)",
              }}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Quick Add
            </Link>
          </motion.div>
        </div>

        {/* Info */}
        <div className="p-4">
          <p
            className="mb-0.5 text-xs uppercase tracking-widest"
            style={{ color: "#7c3aed", fontFamily: "'DM Mono', monospace" }}
          >
            {product.brand}
          </p>
          <Link to={`/products/${product.id}`}>
            <h3
              className="mb-2 leading-snug transition-colors duration-200 hover:text-purple-400 line-clamp-2"
              style={{ color: "#f0f0ff", fontFamily: "'DM Sans', sans-serif", fontWeight: 500, fontSize: "0.9rem" }}
            >
              {product.name}
            </h3>
          </Link>

          {/* Rating */}
          <div className="flex items-center gap-1.5 mb-3">
            <div className="flex">
              {[1, 2, 3, 4, 5].map((s) => (
                <Star
                  key={s}
                  className="w-3 h-3"
                  style={{ color: s <= Math.round(product.rating) ? "#f59e0b" : "rgba(240,240,255,0.15)", fill: s <= Math.round(product.rating) ? "#f59e0b" : "transparent" }}
                />
              ))}
            </div>
            <span style={{ color: "rgba(240,240,255,0.35)", fontSize: "0.72rem", fontFamily: "'DM Sans', sans-serif" }}>
              ({product.reviews})
            </span>
          </div>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span
              style={{ color: "#f0f0ff", fontFamily: "'Playfair Display', serif", fontWeight: 600, fontSize: "1.1rem" }}
            >
              ${product.price.toLocaleString()}
            </span>
            {product.originalPrice && (
              <span
                style={{ color: "rgba(240,240,255,0.3)", fontFamily: "'DM Sans', sans-serif", fontSize: "0.85rem", textDecoration: "line-through" }}
              >
                ${product.originalPrice.toLocaleString()}
              </span>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
