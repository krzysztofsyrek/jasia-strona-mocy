"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Filter,
  Search,
  SlidersHorizontal,
  Package,
  Truck,
  RotateCcw,
  Shield,
} from "lucide-react";
import ProductCard, { type Product } from "@/components/ProductCard";
import { useCart } from "@/components/CartContext";

const allProducts: Product[] = [
  {
    id: "p1",
    name: "Szydełkowy słonik Mini",
    price: 39.99,
    description:
      "Uroczy szydełkowy słonik, ręcznie zrobiony przeze mnie! Każdy jest trochę inny i wyjątkowy.",
    category: "Pluszaki",
    rating: 5,
    reviewCount: 12,
    gradientFrom: "#c084fc",
    gradientTo: "#7c3aed",
    emoji: "🐘",
    badge: "Bestseller",
  },
  {
    id: "p2",
    name: "Szydełkowy dino Stegozaur",
    price: 55.0,
    description:
      "Prehistoryczny przyjaciel! Zielony stegozaur z kolcami na grzbiecie. Idealny dla fanów dinozaurów.",
    category: "Pluszaki",
    rating: 5,
    reviewCount: 8,
    gradientFrom: "#22c55e",
    gradientTo: "#16a34a",
    emoji: "🦕",
    badge: "Nowość",
  },
  {
    id: "p3",
    name: "Keychain Rakieta",
    price: 18.0,
    description:
      "Mini szydełkowa rakieta jako breloczek do kluczy. Idealny prezent dla fana kosmosu!",
    category: "Breloczki",
    rating: 4,
    reviewCount: 23,
    gradientFrom: "#f59e0b",
    gradientTo: "#ef4444",
    emoji: "🚀",
  },
  {
    id: "p4",
    name: "Zestaw Planety – 3 sztuki",
    price: 89.0,
    description:
      "Szydełkowy Układ Słoneczny w miniaturze – Ziemia, Mars i Saturn z pierścieniami!",
    category: "Zestawy",
    rating: 5,
    reviewCount: 6,
    gradientFrom: "#3b82f6",
    gradientTo: "#6366f1",
    emoji: "🪐",
    badge: "Limitowana",
  },
  {
    id: "p5",
    name: "Szydełkowy kaktus – doniczka i roślinka",
    price: 29.0,
    description:
      "Kaktus, który nigdy nie usycha! Szydełkowy kaktus w mini ceramicznej doniczce.",
    category: "Dekoracje",
    rating: 4,
    reviewCount: 15,
    gradientFrom: "#4ade80",
    gradientTo: "#22c55e",
    emoji: "🌵",
  },
  {
    id: "p6",
    name: "Breloczek Serce Tęcza",
    price: 15.0,
    description:
      "Kolorowe szydełkowe serce w tęczowych kolorach. Miłość w każdym ściegu!",
    category: "Breloczki",
    rating: 5,
    reviewCount: 31,
    gradientFrom: "#ec4899",
    gradientTo: "#f43f5e",
    emoji: "🌈",
    badge: "Popularne",
  },
  {
    id: "p7",
    name: "Szydełkowa Sowa Profesor",
    price: 48.0,
    description:
      "Mądra sowa w okularach i mortarboard. Idealny prezent dla każdego fana nauki i wiedzy!",
    category: "Pluszaki",
    rating: 5,
    reviewCount: 4,
    gradientFrom: "#a16207",
    gradientTo: "#92400e",
    emoji: "🦉",
    badge: "Nowość",
  },
  {
    id: "p8",
    name: "Podkładka pod kubek – Układ Słoneczny",
    price: 25.0,
    description:
      "Szydełkowana podkładka z motywem Układu Słonecznego. Twój kubek będzie lądować na planecie!",
    category: "Dekoracje",
    rating: 4,
    reviewCount: 9,
    gradientFrom: "#1e1b4b",
    gradientTo: "#4f46e5",
    emoji: "☕",
  },
];

const categories = ["Wszystkie", "Pluszaki", "Breloczki", "Zestawy", "Dekoracje"];

const sortOptions = [
  { value: "default", label: "Polecane" },
  { value: "price-asc", label: "Cena: rosnąco" },
  { value: "price-desc", label: "Cena: malejąco" },
  { value: "rating", label: "Najwyżej oceniane" },
];

const perks = [
  { icon: Package, text: "Ręcznie robione z miłością" },
  { icon: Truck, text: "Wysyłka w 3-5 dni" },
  { icon: RotateCcw, text: "Zwroty w 14 dni" },
  { icon: Shield, text: "Bezpieczne płatności" },
];

export default function SklepPage() {
  const [selectedCategory, setSelectedCategory] = useState("Wszystkie");
  const [sortBy, setSortBy] = useState("default");
  const [searchQuery, setSearchQuery] = useState("");
  const [showFilters, setShowFilters] = useState(false);
  const { itemCount, totalPrice } = useCart();

  const filteredAndSorted = allProducts
    .filter((p) => {
      const matchesCat =
        selectedCategory === "Wszystkie" || p.category === selectedCategory;
      const matchesSearch =
        searchQuery === "" ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCat && matchesSearch;
    })
    .sort((a, b) => {
      if (sortBy === "price-asc") return a.price - b.price;
      if (sortBy === "price-desc") return b.price - a.price;
      if (sortBy === "rating") return b.rating - a.rating;
      return 0;
    });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative bg-gradient-to-br from-primary-800 via-primary-700 to-purple-700 text-white py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 18 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: `${20 + (i % 5) * 12}px`,
                height: `${20 + (i % 5) * 12}px`,
                left: `${(i * 6) % 95}%`,
                top: `${(i * 9 + 8) % 90}%`,
              }}
              animate={{ opacity: [0.1, 0.4, 0.1] }}
              transition={{ duration: 3 + i * 0.4, repeat: Infinity }}
            />
          ))}
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 bg-white/20 backdrop-blur rounded-full px-4 py-2 mb-6">
              <span className="text-lg" aria-hidden="true">🧶</span>
              <span className="text-sm font-bold">Sklep Jasia</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black mb-4">
              Ręcznie robione cuda! ✨
            </h1>
            <p className="text-white/85 text-lg font-semibold max-w-xl mx-auto">
              Każdy produkt zrobiłem samodzielnie ze szydełka. Każdy jest
              wyjątkowy – bo żaden nie wychodzi identycznie!
            </p>
          </motion.div>
        </div>
      </section>

      {/* Perks bar */}
      <div className="bg-white border-b border-purple-100 py-4 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-wrap justify-center md:justify-between gap-4">
            {perks.map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2 text-sm font-bold text-gray-600">
                <Icon className="w-4 h-4 text-primary-600" aria-hidden="true" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Filters bar */}
      <section className="py-6 px-4 bg-gray-50/80 border-b border-gray-100 sticky top-16 md:top-20 z-30">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center">
            {/* Search */}
            <div className="relative w-full md:w-64">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                aria-hidden="true"
              />
              <input
                type="search"
                placeholder="Szukaj produktów..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-full text-sm font-semibold text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all shadow-sm"
                aria-label="Szukaj produktów"
              />
            </div>

            {/* Category filters */}
            <div className="flex items-center gap-2 flex-wrap">
              {categories.map((cat) => (
                <motion.button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                    selectedCategory === cat
                      ? "bg-gradient-to-r from-primary-700 to-primary-500 text-white shadow-glow"
                      : "bg-white text-gray-600 hover:bg-gray-100 border border-gray-200"
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  {cat}
                </motion.button>
              ))}
            </div>

            {/* Sort + filter toggle */}
            <div className="flex items-center gap-2 ml-auto">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-sm font-bold text-gray-600 bg-white border border-gray-200 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary-400 shadow-sm cursor-pointer"
                aria-label="Sortowanie produktów"
              >
                {sortOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>

              <motion.button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold border transition-all ${
                  showFilters
                    ? "bg-primary-50 text-primary-700 border-primary-200"
                    : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                }`}
                whileTap={{ scale: 0.95 }}
              >
                <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
                Filtry
              </motion.button>
            </div>
          </div>

          {/* Extended filters panel */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden"
              >
                <div className="pt-4 pb-2">
                  <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                      {/* Price range */}
                      <div>
                        <label className="block text-xs font-extrabold text-gray-500 uppercase mb-2">
                          Cena (zł)
                        </label>
                        <div className="flex items-center gap-2">
                          <input
                            type="number"
                            placeholder="Min"
                            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary-300"
                            aria-label="Minimalna cena"
                          />
                          <span className="text-gray-400 font-bold">–</span>
                          <input
                            type="number"
                            placeholder="Max"
                            className="w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-primary-300"
                            aria-label="Maksymalna cena"
                          />
                        </div>
                      </div>

                      {/* Rating filter */}
                      <div>
                        <label className="block text-xs font-extrabold text-gray-500 uppercase mb-2">
                          Minimalna ocena
                        </label>
                        <div className="flex gap-2">
                          {[3, 4, 5].map((stars) => (
                            <button
                              key={stars}
                              className="flex-1 py-2 bg-gray-50 border border-gray-200 rounded-xl text-sm font-bold text-gray-600 hover:border-primary-300 hover:bg-primary-50 transition-colors"
                            >
                              {stars}★+
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Availability */}
                      <div>
                        <label className="block text-xs font-extrabold text-gray-500 uppercase mb-2">
                          Dostępność
                        </label>
                        <div className="flex flex-col gap-2">
                          {["Dostępne", "Limitowane", "Wyprzedaż"].map((opt) => (
                            <label
                              key={opt}
                              className="flex items-center gap-2 cursor-pointer"
                            >
                              <input
                                type="checkbox"
                                className="w-4 h-4 rounded accent-primary-600"
                              />
                              <span className="text-sm font-semibold text-gray-600">
                                {opt}
                              </span>
                            </label>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Products grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-8">
            <p className="text-gray-500 font-semibold text-sm">
              Wyświetlono{" "}
              <span className="font-extrabold text-primary-700">
                {filteredAndSorted.length}
              </span>{" "}
              {filteredAndSorted.length === 1 ? "produkt" : "produktów"}
            </p>
            {itemCount > 0 && (
              <motion.div
                className="flex items-center gap-3 bg-primary-50 border border-primary-100 rounded-full px-4 py-2"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <ShoppingBag className="w-4 h-4 text-primary-600" aria-hidden="true" />
                <span className="text-sm font-bold text-primary-700">
                  {itemCount} {itemCount === 1 ? "produkt" : "produktów"} •{" "}
                  {totalPrice.toFixed(2)} zł
                </span>
              </motion.div>
            )}
          </div>

          <AnimatePresence mode="popLayout">
            {filteredAndSorted.length > 0 ? (
              <motion.div
                key="grid"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {filteredAndSorted.map((product, i) => (
                  <ProductCard key={product.id} product={product} index={i} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                key="empty"
                className="text-center py-24"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                <div className="text-7xl mb-4" aria-hidden="true">🧶</div>
                <h3 className="text-xl font-extrabold text-gray-700 mb-2">
                  Nie znaleziono produktów
                </h3>
                <p className="text-gray-400 font-semibold">
                  Spróbuj zmienić filtry lub wyszukiwaną frazę
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("Wszystkie");
                  }}
                  className="mt-6 btn-primary inline-block"
                >
                  Pokaż wszystkie produkty
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Info banner */}
      <section className="py-12 px-4 pb-24">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="bg-gradient-to-br from-primary-50 to-purple-50 rounded-4xl border border-primary-100 p-8 md:p-12"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="text-center">
              <div className="text-5xl mb-4" aria-hidden="true">🧶</div>
              <h2 className="text-2xl font-black text-gray-900 mb-4">
                O moim sklepie
              </h2>
              <p className="text-gray-600 font-semibold leading-relaxed max-w-2xl mx-auto mb-6">
                Każdy produkt w moim sklepie robiłem ręcznie, sam, szydełkiem i
                wełną. Uczę się nowych wzorów i technik, więc asortyment cały
                czas rośnie! Jeśli chcesz zamówić coś specjalnego – napisz do
                mnie na stronie kontaktowej.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <div className="flex items-center gap-2 bg-white rounded-2xl px-4 py-2.5 shadow-sm border border-purple-100">
                  <Filter className="w-4 h-4 text-primary-600" aria-hidden="true" />
                  <span className="text-sm font-bold text-gray-700">
                    Zamówienia indywidualne
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-white rounded-2xl px-4 py-2.5 shadow-sm border border-purple-100">
                  <Package className="w-4 h-4 text-primary-600" aria-hidden="true" />
                  <span className="text-sm font-bold text-gray-700">
                    Bezpieczne pakowanie
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-white rounded-2xl px-4 py-2.5 shadow-sm border border-purple-100">
                  <Truck className="w-4 h-4 text-primary-600" aria-hidden="true" />
                  <span className="text-sm font-bold text-gray-700">
                    Wysyłka Inpost / DPD
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
