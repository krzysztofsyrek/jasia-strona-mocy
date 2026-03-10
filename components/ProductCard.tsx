"use client";

import { motion } from "framer-motion";
import { ShoppingCart, Star, Heart } from "lucide-react";
import { useState } from "react";
import { useCart } from "@/components/CartContext";

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  rating: number;
  reviewCount: number;
  gradientFrom: string;
  gradientTo: string;
  emoji: string;
  badge?: string;
}

interface ProductCardProps {
  product: Product;
  index?: number;
}

export default function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addItem, isInCart } = useCart();
  const [liked, setLiked] = useState(false);
  const [justAdded, setJustAdded] = useState(false);
  const inCart = isInCart(product.id);

  const handleAddToCart = () => {
    addItem({
      id: product.id,
      name: product.name,
      price: product.price,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1800);
  };

  return (
    <motion.div
      className="product-card group relative"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
      whileHover={{ y: -6 }}
    >
      {/* Badge */}
      {product.badge && (
        <div className="absolute top-3 left-3 z-10 bg-gradient-to-r from-secondary-500 to-accent-red text-white text-xs font-extrabold px-3 py-1 rounded-full shadow-sm">
          {product.badge}
        </div>
      )}

      {/* Wishlist button */}
      <motion.button
        className="absolute top-3 right-3 z-10 w-8 h-8 bg-white/80 backdrop-blur-sm rounded-full flex items-center justify-center shadow-sm border border-white/60 hover:bg-white transition-colors"
        onClick={() => setLiked(!liked)}
        whileTap={{ scale: 0.85 }}
        aria-label={liked ? "Usuń z ulubionych" : "Dodaj do ulubionych"}
      >
        <Heart
          className={`w-4 h-4 transition-colors ${
            liked ? "text-red-500 fill-red-500" : "text-gray-400"
          }`}
          aria-hidden="true"
        />
      </motion.button>

      {/* Image placeholder */}
      <div
        className="relative h-48 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${product.gradientFrom}, ${product.gradientTo})`,
        }}
      >
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-8 h-8 rounded-full bg-white"
              style={{
                left: `${(i % 4) * 28 + 4}%`,
                top: `${Math.floor(i / 4) * 35 + 5}%`,
                opacity: 0.3 + (i % 3) * 0.2,
              }}
            />
          ))}
        </div>

        {/* Main emoji */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          whileHover={{ scale: 1.15, rotate: [0, -5, 5, 0] }}
          transition={{ duration: 0.4 }}
        >
          <span className="text-6xl drop-shadow-lg" role="img" aria-label={product.name}>
            {product.emoji}
          </span>
        </motion.div>

        {/* Shimmer overlay on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Category */}
        <span className="text-xs font-bold text-primary-500 uppercase tracking-wider">
          {product.category}
        </span>

        {/* Title */}
        <h3 className="font-extrabold text-gray-900 text-base mt-1 mb-1 line-clamp-2 leading-snug">
          {product.name}
        </h3>

        {/* Description */}
        <p className="text-gray-500 text-xs line-clamp-2 mb-3 leading-relaxed">
          {product.description}
        </p>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-3.5 h-3.5 ${
                i < Math.round(product.rating)
                  ? "text-secondary-400 fill-secondary-400"
                  : "text-gray-200 fill-gray-200"
              }`}
              aria-hidden="true"
            />
          ))}
          <span className="text-xs text-gray-400 ml-1 font-medium">
            ({product.reviewCount})
          </span>
        </div>

        {/* Price + Button */}
        <div className="flex items-center justify-between gap-2">
          <div>
            <span className="text-xl font-extrabold text-primary-700">
              {product.price.toFixed(2)}
            </span>
            <span className="text-sm font-bold text-primary-500 ml-1">zł</span>
          </div>

          <motion.button
            className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-sm font-bold shadow-sm transition-all duration-200 ${
              justAdded
                ? "bg-green-500 text-white shadow-green-200"
                : inCart
                ? "bg-primary-100 text-primary-700 hover:bg-primary-200"
                : "bg-gradient-to-r from-primary-700 to-primary-500 text-white hover:shadow-glow"
            }`}
            onClick={handleAddToCart}
            whileTap={{ scale: 0.93 }}
            disabled={justAdded}
            aria-label={`Dodaj ${product.name} do koszyka`}
          >
            <ShoppingCart className="w-4 h-4" aria-hidden="true" />
            <span>
              {justAdded ? "Dodano!" : inCart ? "W koszyku" : "Do koszyka"}
            </span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
