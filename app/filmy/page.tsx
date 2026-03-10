"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Youtube, Search, Filter, TrendingUp, Clock, Star } from "lucide-react";
import VideoCard, { type Video } from "@/components/VideoCard";

const allVideos: Video[] = [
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
  },
  {
    id: "v2",
    title: "Szydełkowanie dla początkujących – mój pierwszy słonik!",
    description:
      "Nauczę was robić szydełkowego słonika! To łatwiejsze niż myślicie. Potrzebujecie tylko wełny i szydełka.",
    duration: "15:20",
    views: "18 tys.",
    likes: "2,1 tys.",
    uploadDate: "1 tydzień temu",
    thumbnailGradientFrom: "#a855f7",
    thumbnailGradientTo: "#7c3aed",
    thumbnailEmoji: "🐘",
    category: "Szydełkowanie",
  },
  {
    id: "v3",
    title: "Mój epicki zjazd na nartach w Tatrach! Prawie doleciałem do mety 🎿",
    description:
      "Ferie zimowe były MEGA! Pojechałem do Zakopanego i przejechałem najtrudniejszą trasę w Kotelnica.",
    duration: "12:05",
    views: "31 tys.",
    likes: "3,4 tys.",
    uploadDate: "2 tygodnie temu",
    thumbnailGradientFrom: "#3b82f6",
    thumbnailGradientTo: "#06b6d4",
    thumbnailEmoji: "⛷️",
    category: "Przygody",
  },
  {
    id: "v4",
    title: "TOP 10 faktów o kosmosie, które wysadzą wam mózg! 🌌",
    description:
      "Astronomia jest NIESAMOWITA. Przygotowałem 10 faktów, które na pewno was zadziwią. Gotowi?",
    duration: "11:33",
    views: "42 tys.",
    likes: "4,2 tys.",
    uploadDate: "3 tygodnie temu",
    thumbnailGradientFrom: "#1e1b4b",
    thumbnailGradientTo: "#4f46e5",
    thumbnailEmoji: "🌌",
    category: "Nauka",
  },
  {
    id: "v5",
    title: "Robię szydełkowego dinozaura od zera – timelapse + tutorial",
    description:
      "Stegozaur z zielonej wełny – mój nowy ulubiony projekt! Filmik pokazuje cały proces od początku do końca.",
    duration: "22:15",
    views: "9 tys.",
    likes: "1,3 tys.",
    uploadDate: "1 miesiąc temu",
    thumbnailGradientFrom: "#22c55e",
    thumbnailGradientTo: "#16a34a",
    thumbnailEmoji: "🦕",
    category: "Szydełkowanie",
  },
  {
    id: "v6",
    title: "Eksperyment: Czy żarówka LED naprawdę oszczędza prąd? Sprawdzam!",
    description:
      "Mam miernik prądu i sprawdzam różne żarówki. Wyniki są SZOKUJĄCE. Elektryczność to mega ciekawy temat!",
    duration: "9:47",
    views: "16 tys.",
    likes: "1,5 tys.",
    uploadDate: "1 miesiąc temu",
    thumbnailGradientFrom: "#fbbf24",
    thumbnailGradientTo: "#f59e0b",
    thumbnailEmoji: "💡",
    category: "Nauka",
  },
  {
    id: "v7",
    title: "UNBOXING: Dostałem nowe szydełkowe akcesoria z Japonii! 🎁",
    description:
      "Mama zamówiła mi zestaw szydełek z Japonii i to jest niesamowite! Pierwsze wrażenia i test na żywo.",
    duration: "7:22",
    views: "11 tys.",
    likes: "1,1 tys.",
    uploadDate: "6 tygodni temu",
    thumbnailGradientFrom: "#f43f5e",
    thumbnailGradientTo: "#ec4899",
    thumbnailEmoji: "🎁",
    category: "Vlog",
  },
  {
    id: "v8",
    title: "Jak działa silnik rakietowy? Buduję rakietę na wodę! 🚀",
    description:
      "Fizyka w akcji! Zbudowałem rakietę z butelki PET i pompy rowerowej. Czy doleci do nieba?",
    duration: "14:08",
    views: "55 tys.",
    likes: "5,8 tys.",
    uploadDate: "2 miesiące temu",
    thumbnailGradientFrom: "#7c3aed",
    thumbnailGradientTo: "#ef4444",
    thumbnailEmoji: "🚀",
    category: "Nauka",
  },
  {
    id: "v9",
    title: "Szydełkowy breloczek rakieta – mini tutorial dla każdego",
    description:
      "Mój najpopularniejszy produkt ze sklepu – teraz w formie darmowego tutorialu! Robicie to razem ze mną!",
    duration: "10:55",
    views: "27 tys.",
    likes: "2,9 tys.",
    uploadDate: "2 miesiące temu",
    thumbnailGradientFrom: "#f97316",
    thumbnailGradientTo: "#fbbf24",
    thumbnailEmoji: "🧶",
    category: "Szydełkowanie",
  },
];

const categories = ["Wszystkie", "Nauka", "Szydełkowanie", "Przygody", "Vlog"];

const sortOptions = [
  { value: "newest", label: "Najnowsze", icon: Clock },
  { value: "popular", label: "Najpopularniejsze", icon: TrendingUp },
  { value: "top", label: "Najwyżej oceniane", icon: Star },
];

export default function FilmyPage() {
  const [selectedCategory, setSelectedCategory] = useState("Wszystkie");
  const [sortBy, setSortBy] = useState("newest");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredVideos = allVideos.filter((video) => {
    const matchesCategory =
      selectedCategory === "Wszystkie" || video.category === selectedCategory;
    const matchesSearch =
      searchQuery === "" ||
      video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      video.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="relative bg-gradient-to-br from-red-600 via-red-500 to-orange-500 text-white py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 15 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: `${25 + (i % 4) * 15}px`,
                height: `${25 + (i % 4) * 15}px`,
                left: `${(i * 7) % 95}%`,
                top: `${(i * 11 + 5) % 90}%`,
              }}
              animate={{ opacity: [0.1, 0.5, 0.1] }}
              transition={{ duration: 2 + i * 0.5, repeat: Infinity }}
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
              <Youtube className="w-5 h-5" aria-hidden="true" />
              <span className="text-sm font-bold">Mój kanał YouTube</span>
            </div>
            <h1 className="text-4xl sm:text-5xl font-black mb-4">
              Moje filmy 🎬
            </h1>
            <p className="text-white/85 text-lg font-semibold max-w-xl mx-auto">
              Eksperymenty naukowe, tutoriale szydełkowe, narciarskie przygody i
              mnóstwo zabawy! Wybierz co chcesz oglądać.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters and search */}
      <section className="py-8 px-4 bg-white border-b border-gray-100 sticky top-16 md:top-20 z-30 shadow-sm">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
            {/* Search */}
            <div className="relative w-full md:w-72">
              <Search
                className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
                aria-hidden="true"
              />
              <input
                type="search"
                placeholder="Szukaj filmów..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-gray-50 border border-gray-200 rounded-full text-sm font-semibold text-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary-400 focus:border-transparent transition-all"
                aria-label="Szukaj filmów"
              />
            </div>

            {/* Category filters */}
            <div className="flex items-center gap-2 flex-wrap">
              <Filter className="w-4 h-4 text-gray-400 flex-shrink-0" aria-hidden="true" />
              {categories.map((cat) => (
                <motion.button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-full text-sm font-bold transition-all ${
                    selectedCategory === cat
                      ? "bg-gradient-to-r from-primary-700 to-primary-500 text-white shadow-glow"
                      : "bg-gray-100 text-gray-600 hover:bg-gray-200"
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  {cat}
                </motion.button>
              ))}
            </div>

            {/* Sort */}
            <div className="flex items-center gap-2 flex-shrink-0">
              {sortOptions.map(({ value, label, icon: Icon }) => (
                <motion.button
                  key={value}
                  onClick={() => setSortBy(value)}
                  className={`flex items-center gap-1.5 px-3 py-2 rounded-full text-xs font-bold transition-all ${
                    sortBy === value
                      ? "bg-secondary-100 text-secondary-700 border border-secondary-200"
                      : "text-gray-500 hover:bg-gray-100"
                  }`}
                  whileTap={{ scale: 0.95 }}
                >
                  <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                  {label}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Videos grid */}
      <section className="py-12 px-4">
        <div className="max-w-7xl mx-auto">
          {/* Result count */}
          <motion.div
            className="flex items-center justify-between mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <p className="text-gray-500 font-semibold text-sm">
              Znaleziono{" "}
              <span className="font-extrabold text-primary-700">
                {filteredVideos.length}
              </span>{" "}
              {filteredVideos.length === 1 ? "film" : "filmów"}
              {selectedCategory !== "Wszystkie" && (
                <span> w kategorii &ldquo;{selectedCategory}&rdquo;</span>
              )}
            </p>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="text-sm font-bold text-primary-600 hover:text-primary-800 transition-colors"
              >
                Wyczyść wyszukiwanie ✕
              </button>
            )}
          </motion.div>

          <AnimatePresence mode="popLayout">
            {filteredVideos.length > 0 ? (
              <motion.div
                key="grid"
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                {filteredVideos.map((video, i) => (
                  <VideoCard key={video.id} video={video} index={i} />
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
                <div className="text-7xl mb-4" aria-hidden="true">🔍</div>
                <h3 className="text-xl font-extrabold text-gray-700 mb-2">
                  Nie znaleziono filmów
                </h3>
                <p className="text-gray-400 font-semibold">
                  Spróbuj innego zapytania lub kategorii
                </p>
                <button
                  onClick={() => {
                    setSearchQuery("");
                    setSelectedCategory("Wszystkie");
                  }}
                  className="mt-6 btn-primary inline-block"
                >
                  Pokaż wszystkie filmy
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* YouTube CTA */}
      <section className="py-16 px-4 pb-24">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="bg-gradient-to-br from-red-600 to-red-500 rounded-4xl p-10 text-white text-center shadow-2xl shadow-red-200/40 relative overflow-hidden"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="absolute -top-8 -right-8 w-32 h-32 bg-white/10 rounded-full blur-xl" />
            <div className="absolute -bottom-8 -left-8 w-40 h-40 bg-white/10 rounded-full blur-xl" />

            <Youtube className="w-16 h-16 mx-auto mb-6 text-white" aria-hidden="true" />
            <h2 className="text-2xl md:text-3xl font-black mb-4">
              Chcesz więcej? Subskrybuj! 🔔
            </h2>
            <p className="text-white/85 font-semibold text-lg max-w-md mx-auto mb-8">
              Nowy film co tydzień! Dołącz do ponad 47 000 widzów i nie
              przegap żadnego odcinka.
            </p>
            <motion.a
              href="https://youtube.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-red-600 font-extrabold px-8 py-3.5 rounded-full shadow-lg hover:shadow-xl transition-shadow"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Youtube className="w-5 h-5" aria-hidden="true" />
              Subskrybuj Jasia na YouTube
            </motion.a>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
