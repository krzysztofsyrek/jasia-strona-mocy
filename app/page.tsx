"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Play,
  ShoppingBag,
  ChevronRight,
  Sparkles,
  Youtube,
  Star,
  Rocket,
  ArrowRight,
} from "lucide-react";
import HeroBlobs from "@/components/HeroBlobs";
import VideoCard, { type Video } from "@/components/VideoCard";
import ProductCard, { type Product } from "@/components/ProductCard";
import ScienceBanner from "@/components/ScienceBanner";

const featuredVideos: Video[] = [
  {
    id: "v1",
    title: "Jak zrobić wulkan z sodą oczyszczoną? Eksplodujący eksperyment!",
    description:
      "Dziś pokazuję mój ulubiony eksperyment chemiczny! Potrzebujemy tylko socy i octu – zobaczcie co się stanie!",
    duration: "8:42",
    views: "24 tys.",
    likes: "1,8 tys.",
    uploadDate: "3 dni temu",
    thumbnailGradientFrom: "#ef4444",
    thumbnailGradientTo: "#f97316",
    thumbnailEmoji: "🌋",
    category: "Nauka",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    id: "v2",
    title: "Szydełkowanie dla początkujących – mój pierwszy słonik!",
    description:
      "Nauczę was robić szydełkowego słonika! To łatwiejsze niż myślicie, obiecuję! Potrzebujecie tylko wełny i szydełka.",
    duration: "15:20",
    views: "18 tys.",
    likes: "2,1 tys.",
    uploadDate: "1 tydzień temu",
    thumbnailGradientFrom: "#a855f7",
    thumbnailGradientTo: "#7c3aed",
    thumbnailEmoji: "🐘",
    category: "Szydełkowanie",
    youtubeId: "dQw4w9WgXcQ",
  },
  {
    id: "v3",
    title: "Mój epicki zjazd na nartach w Tatrach! Prawie doleciałem do mety 🎿",
    description:
      "Ferie zimowe były MEGA! Pojechałem do Zakopanego i przejechałem najtrudniejszą trasę w Kotelnica. Musicie to zobaczyć!",
    duration: "12:05",
    views: "31 tys.",
    likes: "3,4 tys.",
    uploadDate: "2 tygodnie temu",
    thumbnailGradientFrom: "#3b82f6",
    thumbnailGradientTo: "#06b6d4",
    thumbnailEmoji: "⛷️",
    category: "Przygody",
    youtubeId: "dQw4w9WgXcQ",
  },
];

const featuredProducts: Product[] = [
  {
    id: "p1",
    name: "Szydełkowy słonik Mini",
    price: 39.99,
    description: "Uroczy szydełkowy słonik, ręcznie zrobiony przeze mnie! Każdy jest trochę inny.",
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
    price: 55.00,
    description: "Prehistoryczny przyjaciel! Zielony stegozaur z kolcami na grzbiecie. Idealny dla fanów dinozaurów.",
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
    price: 18.00,
    description: "Mini szydełkowa rakieta jako breloczek do kluczy. Idealny prezent dla fana kosmosu!",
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
    price: 89.00,
    description: "Szydełkowy Układ Słoneczny w miniaturze – Ziemia, Mars i Saturn z pierścieniami!",
    category: "Zestawy",
    rating: 5,
    reviewCount: 6,
    gradientFrom: "#3b82f6",
    gradientTo: "#6366f1",
    emoji: "🪐",
    badge: "Limitowana",
  },
];

const stats = [
  { value: "12", label: "lat", emoji: "🎂" },
  { value: "47K", label: "subskrybentów", emoji: "📺" },
  { value: "85+", label: "filmów", emoji: "🎬" },
  { value: "30+", label: "produktów w sklepie", emoji: "🧶" },
];

export default function HomePage() {
  return (
    <>
      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-hero-gradient">
        <HeroBlobs />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div>
              <motion.div
                className="inline-flex items-center gap-2 bg-white/80 backdrop-blur rounded-full px-4 py-2 mb-6 shadow-sm border border-purple-100"
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                <Sparkles className="w-4 h-4 text-secondary-500" aria-hidden="true" />
                <span className="text-sm font-bold text-gray-700">
                  Witaj na Jasiej Stronie Mocy! 🌟
                </span>
              </motion.div>

              <motion.h1
                className="text-4xl sm:text-5xl md:text-6xl font-black leading-tight mb-6"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
              >
                <span className="text-gradient-purple block">Nauka, narty</span>
                <span className="text-gray-900 block">i szydełkowanie!</span>
                <span className="text-gradient-yellow block text-3xl sm:text-4xl mt-2">
                  Moc tkwi w wiedzy 🚀
                </span>
              </motion.h1>

              <motion.p
                className="text-gray-600 text-lg md:text-xl leading-relaxed mb-8 max-w-lg font-semibold"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.25 }}
              >
                Cześć! Mam 12 lat i kocham odkrywać tajemnice nauki, szusować
                po stokach i tworzyć cuda ze szydełkiem. Dołącz do moich
                przygód!
              </motion.p>

              {/* CTA Buttons */}
              <motion.div
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.4 }}
              >
                <Link href="/filmy">
                  <motion.button
                    className="btn-primary flex items-center gap-2 text-base"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Play className="w-5 h-5 fill-white" aria-hidden="true" />
                    Oglądaj filmy
                  </motion.button>
                </Link>
                <Link href="/sklep">
                  <motion.button
                    className="btn-secondary flex items-center gap-2 text-base"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <ShoppingBag className="w-5 h-5" aria-hidden="true" />
                    Sklep Jasia
                  </motion.button>
                </Link>
              </motion.div>

              {/* Mini stats */}
              <motion.div
                className="flex flex-wrap gap-4 mt-10"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6 }}
              >
                {stats.map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    className="flex items-center gap-2 bg-white/70 backdrop-blur rounded-2xl px-4 py-2.5 shadow-sm border border-purple-100"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.6 + i * 0.1 }}
                  >
                    <span className="text-lg" aria-hidden="true">{stat.emoji}</span>
                    <div>
                      <span className="block text-lg font-black text-primary-700 leading-none">
                        {stat.value}
                      </span>
                      <span className="block text-xs font-bold text-gray-500">
                        {stat.label}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Right: Hero visual */}
            <motion.div
              className="relative hidden lg:flex items-center justify-center"
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              {/* Main card */}
              <motion.div
                className="relative w-80 h-80 bg-gradient-to-br from-primary-700 via-primary-600 to-purple-500 rounded-4xl shadow-2xl shadow-purple-300/50 flex items-center justify-center"
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              >
                {/* Pattern */}
                <div className="absolute inset-0 rounded-4xl overflow-hidden opacity-20">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <div
                      key={i}
                      className="absolute bg-white rounded-full"
                      style={{
                        width: `${20 + (i % 4) * 12}px`,
                        height: `${20 + (i % 4) * 12}px`,
                        left: `${(i % 4) * 26}%`,
                        top: `${Math.floor(i / 4) * 26}%`,
                      }}
                    />
                  ))}
                </div>
                <span className="text-9xl filter drop-shadow-lg" role="img" aria-label="Jaś">
                  🧒
                </span>

                {/* Floating badges around */}
                <motion.div
                  className="absolute -top-6 -right-6 bg-white rounded-2xl shadow-lg px-4 py-2.5 flex items-center gap-2 border border-purple-100"
                  animate={{ y: [0, -8, 0], rotate: [0, 3, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                >
                  <Youtube className="w-5 h-5 text-red-500" aria-hidden="true" />
                  <span className="text-sm font-extrabold text-gray-800">47K sub</span>
                </motion.div>

                <motion.div
                  className="absolute -bottom-4 -left-6 bg-white rounded-2xl shadow-lg px-4 py-2.5 flex items-center gap-2 border border-yellow-100"
                  animate={{ y: [0, 8, 0], rotate: [0, -3, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                >
                  <span className="text-lg" aria-hidden="true">🧶</span>
                  <span className="text-sm font-extrabold text-gray-800">Sklep online</span>
                </motion.div>

                <motion.div
                  className="absolute top-1/3 -left-10 bg-white rounded-2xl shadow-lg px-3 py-2 flex items-center gap-1.5 border border-green-100"
                  animate={{ x: [0, -5, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
                >
                  <span className="text-base" aria-hidden="true">⛷️</span>
                  <span className="text-xs font-extrabold text-gray-700">Narciarz</span>
                </motion.div>
              </motion.div>

              {/* Orbiting stars */}
              {[0, 1, 2, 3].map((i) => (
                <motion.div
                  key={i}
                  className="absolute"
                  animate={{ rotate: 360 }}
                  transition={{
                    duration: 8 + i * 2,
                    repeat: Infinity,
                    ease: "linear",
                    delay: i * 0.5,
                  }}
                  style={{
                    width: `${280 + i * 40}px`,
                    height: `${280 + i * 40}px`,
                    top: "50%",
                    left: "50%",
                    marginTop: `-${(280 + i * 40) / 2}px`,
                    marginLeft: `-${(280 + i * 40) / 2}px`,
                  }}
                >
                  <Star
                    className="absolute w-4 h-4 text-secondary-400 fill-secondary-400"
                    style={{ top: 0, left: "50%", marginLeft: "-8px" }}
                    aria-hidden="true"
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Bottom gradient fade */}
        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#FAFAFA] to-transparent pointer-events-none" />
      </section>

      {/* ===== FEATURED VIDEOS ===== */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 bg-red-50 rounded-full px-4 py-2 mb-4">
              <Youtube className="w-5 h-5 text-red-500" aria-hidden="true" />
              <span className="text-sm font-extrabold text-red-600 uppercase tracking-wide">
                Najnowsze filmy
              </span>
            </div>
            <h2 className="section-title text-gradient-purple">
              Co nowego u Jasia?
            </h2>
            <p className="section-subtitle">
              Eksperymenty, szydełkowanie, narty i mnóstwo zabawy – sprawdź
              moje ostatnie filmy!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredVideos.map((video, i) => (
              <VideoCard key={video.id} video={video} index={i} featured={i === 0} />
            ))}
          </div>

          <motion.div
            className="text-center mt-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Link href="/filmy">
              <motion.button
                className="inline-flex items-center gap-2 border-2 border-primary-700 text-primary-700 font-bold px-8 py-3 rounded-full hover:bg-primary-50 transition-colors"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                Zobacz wszystkie filmy
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ===== SCIENCE BANNER ===== */}
      <ScienceBanner />

      {/* ===== FEATURED PRODUCTS ===== */}
      <section className="py-20 px-4 bg-gradient-to-b from-[#FAFAFA] to-purple-50/50">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-12"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="inline-flex items-center gap-2 bg-purple-50 rounded-full px-4 py-2 mb-4">
              <span className="text-lg" aria-hidden="true">🧶</span>
              <span className="text-sm font-extrabold text-primary-700 uppercase tracking-wide">
                Sklep Jasia
              </span>
            </div>
            <h2 className="section-title text-gradient-purple">
              Ręcznie robione cuda!
            </h2>
            <p className="section-subtitle">
              Każdy produkt zrobiłem samodzielnie ze szydełka. Każdy jest
              wyjątkowy i pełen miłości!
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>

          <motion.div
            className="text-center mt-10"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
          >
            <Link href="/sklep">
              <motion.button
                className="btn-secondary inline-flex items-center gap-2"
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
              >
                <ShoppingBag className="w-5 h-5" aria-hidden="true" />
                Przejdź do sklepu
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ===== NEWSLETTER / CTA BANNER ===== */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="relative overflow-hidden bg-gradient-to-br from-primary-800 to-primary-600 rounded-4xl p-10 md:p-16 text-white text-center shadow-2xl shadow-purple-300/30"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {/* Background blobs */}
            <div className="absolute -top-10 -left-10 w-40 h-40 bg-white/10 rounded-full blur-xl" />
            <div className="absolute -bottom-10 -right-10 w-48 h-48 bg-white/10 rounded-full blur-xl" />

            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            >
              <Rocket className="w-16 h-16 mx-auto mb-6 text-secondary-300" aria-hidden="true" />
            </motion.div>

            <h2 className="text-3xl md:text-4xl font-black mb-4">
              Dołącz do ekipy Jasia! 🚀
            </h2>
            <p className="text-primary-200 text-lg font-semibold mb-8 max-w-xl mx-auto">
              Subskrybuj na YouTube i bądź na bieżąco z moimi eksperymentami,
              szydełkowymi projektami i przygodami narciarskimi!
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                <motion.button
                  className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 text-white font-extrabold px-8 py-3.5 rounded-full shadow-lg transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Youtube className="w-5 h-5" aria-hidden="true" />
                  Subskrybuj na YouTube
                </motion.button>
              </a>
              <Link href="/o-mnie">
                <motion.button
                  className="flex items-center justify-center gap-2 bg-white/20 backdrop-blur hover:bg-white/30 text-white font-extrabold px-8 py-3.5 rounded-full border border-white/30 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  Poznaj Jasia
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </motion.button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
