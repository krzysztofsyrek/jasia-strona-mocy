"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import {
  Mountain,
  FlaskConical,
  Scissors,
  Youtube,
  Star,
  Heart,
  Rocket,
  BookOpen,
  Music,
  GraduationCap,
  ArrowRight,
  Trophy,
} from "lucide-react";

const hobbies = [
  {
    icon: Mountain,
    emoji: "⛷️",
    title: "Narciarstwo",
    description:
      "Zimą całą duszą jestem na stoku! Zjeżdżam od 5 roku życia i uwielbiam slalom. Moje ulubione miejsce to Kotlenica Białczańska w Tatrach.",
    gradientFrom: "#3b82f6",
    gradientTo: "#06b6d4",
    facts: ["Trasa Wierch Czoło", "500 km trasy zjazdowej", "FIS Junior"],
  },
  {
    icon: FlaskConical,
    emoji: "🔬",
    title: "Nauka i eksperymenty",
    description:
      "Nauka to supermoc! Robię eksperymenty chemiczne, fascynuje mnie astronomia i fizyka kwantowa (serio, to mega ciekawe!). Na moim kanale tłumaczę naukę prosto.",
    gradientFrom: "#a855f7",
    gradientTo: "#7c3aed",
    facts: ["Chemia", "Astronomia", "Fizyka"],
  },
  {
    icon: Scissors,
    emoji: "🧶",
    title: "Szydełkowanie",
    description:
      "Tak, chłopcy też szydelkują! Zacząłem w wieku 9 lat i już nie mogę przestać. Robię amigurumi – małe szydełkowe figurki, które sprzedaję w moim sklepie.",
    gradientFrom: "#ec4899",
    gradientTo: "#f43f5e",
    facts: ["Amigurumi", "30+ projektów", "Własny sklep"],
  },
];

const timeline = [
  {
    year: "2012",
    emoji: "👶",
    event: "Przychodzę na świat!",
    detail: "Urodziłem się w piękny zimowy poranek.",
  },
  {
    year: "2017",
    emoji: "⛷️",
    event: "Pierwszy zjazd na nartach",
    detail: "Tata zabrał mnie na stok i wpadłem w nałóg na całe życie!",
  },
  {
    year: "2021",
    emoji: "🧶",
    event: "Odkrywam szydełkowanie",
    detail: "Babcia nauczyła mnie podstaw. Przez miesiąc robiłem tylko łańcuszki.",
  },
  {
    year: "2022",
    emoji: "🎬",
    event: "Zakładam kanał YouTube",
    detail: "Pierwszy film o eksperymencie z mentos i colą. 47 wyświetleń!",
  },
  {
    year: "2023",
    emoji: "🚀",
    event: "10 000 subskrybentów!",
    detail: "Nie mogłem uwierzyć. Płakałem ze szczęścia.",
  },
  {
    year: "2024",
    emoji: "🛍️",
    event: "Otwieram sklep online",
    detail: "Sprzedaję swoje szydełkowe dzieła. Pierwsze 5 zamówień w jeden dzień!",
  },
];

const achievements = [
  { icon: Youtube, label: "47K subskrybentów", emoji: "📺" },
  { icon: Trophy, label: "Konkurs naukowy – 2. miejsce", emoji: "🏆" },
  { icon: Star, label: "85+ filmów na YouTube", emoji: "⭐" },
  { icon: Heart, label: "30+ produktów w sklepie", emoji: "🧶" },
];

const funFacts = [
  { emoji: "🍕", text: "Moja ulubiona pizza to hawajska (nie oceniajcie!)" },
  { emoji: "🎮", text: "Gram w Minecrafta i zbuduję tam model Układu Słonecznego" },
  { emoji: "🐶", text: "Mam psa Borka – beagle, który zjadł moje szydełko" },
  { emoji: "📚", text: "Przeczytałem całą serię Wiedźmina zanim miałem 11 lat" },
  { emoji: "🌙", text: "Mam teleskop i oglądałem zaćmienie Księżyca na żywo" },
  { emoji: "🧁", text: "Piekę muffinki lepiej niż mama (ona się zgadza!)" },
];

export default function AboutPage() {
  return (
    <div className="min-h-screen">
      {/* Hero header */}
      <section className="relative bg-gradient-to-br from-primary-900 via-primary-800 to-purple-800 text-white py-24 px-4 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              className="absolute rounded-full bg-white"
              style={{
                width: `${20 + (i % 5) * 15}px`,
                height: `${20 + (i % 5) * 15}px`,
                left: `${(i * 13) % 100}%`,
                top: `${(i * 17 + 10) % 100}%`,
              }}
              animate={{ opacity: [0.1, 0.4, 0.1] }}
              transition={{ duration: 3 + i, repeat: Infinity }}
            />
          ))}
        </div>

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            className="inline-flex items-center gap-2 bg-white/20 backdrop-blur rounded-full px-4 py-2 mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Rocket className="w-4 h-4 text-secondary-300" aria-hidden="true" />
            <span className="text-sm font-bold text-white/90">Kim jestem?</span>
          </motion.div>

          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl font-black mb-6"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Cześć, jestem{" "}
            <span className="text-secondary-300">Jaś</span>! 👋
          </motion.h1>

          <motion.p
            className="text-primary-200 text-xl font-semibold max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            12-letni YouTuber, naukowiec-amator, narciarz i szydełkowicz.
            Odkrywam świat i dzielę się nim z Wami!
          </motion.p>
        </div>
      </section>

      {/* Split layout: photo + intro */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Photo placeholder */}
            <motion.div
              className="relative"
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="relative">
                {/* Main photo box */}
                <div className="w-full aspect-square max-w-md mx-auto bg-gradient-to-br from-primary-100 to-purple-200 rounded-4xl shadow-2xl shadow-purple-200/50 flex items-center justify-center overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary-600/20 to-purple-400/30" />
                  <div className="absolute inset-0 opacity-5">
                    {Array.from({ length: 20 }).map((_, i) => (
                      <div
                        key={i}
                        className="absolute bg-primary-700 rounded-full"
                        style={{
                          width: `${15 + (i % 4) * 10}px`,
                          height: `${15 + (i % 4) * 10}px`,
                          left: `${(i * 11) % 90}%`,
                          top: `${(i * 13 + 5) % 90}%`,
                        }}
                      />
                    ))}
                  </div>
                  <motion.div
                    className="relative z-10 text-center"
                    animate={{ y: [0, -8, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  >
                    <span className="text-9xl block" role="img" aria-label="Jaś">🧒</span>
                    <p className="text-primary-700 font-extrabold text-xl mt-4">To ja – Jaś!</p>
                    <p className="text-primary-500 font-semibold text-sm">zdjęcie wkrótce 📸</p>
                  </motion.div>
                </div>

                {/* Floating cards */}
                <motion.div
                  className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-lg px-3 py-2.5 border border-purple-100 flex items-center gap-2"
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                >
                  <span className="text-2xl" aria-hidden="true">⛷️</span>
                  <div>
                    <p className="text-xs font-extrabold text-gray-800">Narciarz</p>
                    <p className="text-xs text-gray-500">od 5 roku życia</p>
                  </div>
                </motion.div>

                <motion.div
                  className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-lg px-3 py-2.5 border border-yellow-100 flex items-center gap-2"
                  animate={{ y: [0, 8, 0] }}
                  transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                >
                  <span className="text-2xl" aria-hidden="true">🧶</span>
                  <div>
                    <p className="text-xs font-extrabold text-gray-800">Szydełkowicz</p>
                    <p className="text-xs text-gray-500">30+ projektów</p>
                  </div>
                </motion.div>
              </div>
            </motion.div>

            {/* Story */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-3xl font-black text-gray-900 mb-6">
                Moja historia 📖
              </h2>

              <div className="space-y-5 text-gray-600 font-semibold leading-relaxed">
                <p>
                  Mam 12 lat i mieszkam w Polsce z rodzicami i moim psem
                  Borkiem. Od kiedy pamiętam, ciekawość jest moją supermocą –
                  zawsze muszę wiedzieć <em>jak</em> i <em>dlaczego</em>
                  coś działa.
                </p>
                <p>
                  <strong className="text-primary-700">Narty</strong> to moja
                  pierwsza miłość. Tata zabrał mnie na stok gdy miałem 5 lat i
                  od razu wiedziałem, że to jest coś dla mnie. Teraz trenuję
                  slalom i marzę o zawodach FIS Junior!
                </p>
                <p>
                  <strong className="text-primary-700">Nauka</strong> to moja
                  prawdziwa pasja. Mam w domu mini laboratorium – mnóstwo
                  chemikaliów, mikroskop i teleskop. Na moim kanale YouTube
                  tłumaczę trudne rzeczy w prosty sposób.
                </p>
                <p>
                  <strong className="text-primary-700">Szydełkowanie</strong>{" "}
                  zaczęło się od babci Heli, która nauczyła mnie podstaw w
                  czasie lockdownu. Zacząłem od prostych łańcuszków, a teraz
                  robię skomplikowane amigurumi, które sprzedaję w moim sklepie!
                </p>
              </div>

              <div className="flex flex-wrap gap-3 mt-8">
                <Link href="/filmy">
                  <motion.button
                    className="btn-primary flex items-center gap-2"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Youtube className="w-5 h-5" aria-hidden="true" />
                    Oglądaj moje filmy
                  </motion.button>
                </Link>
                <Link href="/sklep">
                  <motion.button
                    className="border-2 border-primary-700 text-primary-700 font-bold px-6 py-3 rounded-full hover:bg-primary-50 transition-colors flex items-center gap-2"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    Mój sklep
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </motion.button>
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Hobbies section */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-purple-50/30">
        <div className="max-w-6xl mx-auto">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title text-gradient-purple">
              Moje pasje 🌟
            </h2>
            <p className="section-subtitle">
              Trzy rzeczy, które kocham najbardziej – i dlaczego powinieneś je pokochać też!
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {hobbies.map((hobby, i) => {
              const Icon = hobby.icon;
              return (
                <motion.div
                  key={hobby.title}
                  className="bg-white rounded-3xl shadow-card border border-purple-50 overflow-hidden"
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                  whileHover={{ y: -6 }}
                >
                  {/* Header */}
                  <div
                    className="h-32 flex items-center justify-center relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${hobby.gradientFrom}, ${hobby.gradientTo})`,
                    }}
                  >
                    <div className="absolute inset-0 opacity-15">
                      {Array.from({ length: 8 }).map((_, j) => (
                        <div
                          key={j}
                          className="absolute bg-white rounded-full"
                          style={{
                            width: `${20 + j * 8}px`,
                            height: `${20 + j * 8}px`,
                            left: `${j * 14}%`,
                            top: `${(j * 18) % 80}%`,
                          }}
                        />
                      ))}
                    </div>
                    <motion.span
                      className="text-6xl relative z-10"
                      animate={{ rotate: [0, -5, 5, 0] }}
                      transition={{ duration: 4 + i, repeat: Infinity, ease: "easeInOut" }}
                      role="img"
                      aria-label={hobby.title}
                    >
                      {hobby.emoji}
                    </motion.span>
                  </div>

                  {/* Content */}
                  <div className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Icon className="w-5 h-5 text-primary-600" aria-hidden="true" />
                      <h3 className="font-extrabold text-gray-900 text-lg">
                        {hobby.title}
                      </h3>
                    </div>
                    <p className="text-gray-600 text-sm leading-relaxed mb-4 font-medium">
                      {hobby.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {hobby.facts.map((fact) => (
                        <span
                          key={fact}
                          className="bg-primary-50 text-primary-700 text-xs font-bold px-3 py-1 rounded-full"
                        >
                          {fact}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-4">
        <div className="max-w-3xl mx-auto">
          <motion.div
            className="text-center mb-14"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="section-title text-gradient-purple">
              Moja historia w skrócie ⏰
            </h2>
          </motion.div>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary-300 to-purple-400" />

            <div className="space-y-8">
              {timeline.map((item, i) => (
                <motion.div
                  key={item.year}
                  className="relative flex gap-6"
                  initial={{ opacity: 0, x: -30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-30px" }}
                  transition={{ duration: 0.4, delay: i * 0.08 }}
                >
                  {/* Dot */}
                  <div className="relative flex-shrink-0">
                    <div className="w-12 h-12 bg-white border-4 border-primary-400 rounded-full flex items-center justify-center shadow-md text-xl">
                      {item.emoji}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 bg-white rounded-2xl p-4 shadow-card border border-purple-50 mt-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-xs font-extrabold text-primary-600 bg-primary-50 rounded-full px-3 py-0.5">
                        {item.year}
                      </span>
                      <h3 className="font-extrabold text-gray-900 text-sm">
                        {item.event}
                      </h3>
                    </div>
                    <p className="text-gray-500 text-xs font-medium leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Fun facts + Achievements */}
      <section className="py-20 px-4 bg-gradient-to-b from-purple-50/30 to-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12">
            {/* Fun facts */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-black text-gray-900 mb-8 flex items-center gap-2">
                <span aria-hidden="true">🎲</span> Ciekawostki o mnie
              </h2>
              <div className="space-y-4">
                {funFacts.map((fact, i) => (
                  <motion.div
                    key={i}
                    className="flex items-start gap-4 bg-white rounded-2xl p-4 shadow-card border border-purple-50"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.07 }}
                    whileHover={{ x: 4 }}
                  >
                    <span className="text-2xl flex-shrink-0" role="img" aria-hidden="true">
                      {fact.emoji}
                    </span>
                    <p className="text-gray-700 font-semibold text-sm leading-relaxed">
                      {fact.text}
                    </p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Achievements */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-2xl font-black text-gray-900 mb-8 flex items-center gap-2">
                <span aria-hidden="true">🏆</span> Moje osiągnięcia
              </h2>
              <div className="space-y-4">
                {achievements.map((a, i) => {
                  const Icon = a.icon;
                  return (
                    <motion.div
                      key={i}
                      className="flex items-center gap-4 bg-gradient-to-r from-primary-50 to-purple-50 rounded-2xl p-4 border border-primary-100"
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.09 }}
                    >
                      <div className="w-12 h-12 bg-gradient-to-br from-primary-600 to-primary-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-glow">
                        <Icon className="w-6 h-6 text-white" aria-hidden="true" />
                      </div>
                      <div>
                        <span className="text-lg mr-2" role="img" aria-hidden="true">
                          {a.emoji}
                        </span>
                        <span className="font-extrabold text-gray-900 text-sm">
                          {a.label}
                        </span>
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Quote */}
              <motion.div
                className="mt-8 bg-gradient-to-br from-primary-700 to-primary-600 rounded-3xl p-6 text-white"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
              >
                <BookOpen className="w-8 h-8 text-secondary-300 mb-3" aria-hidden="true" />
                <blockquote className="text-lg font-bold italic leading-relaxed text-white/95">
                  "Ciekawość to nie wada – to supermoc. Nigdy nie przestawaj
                  zadawać pytania 'dlaczego?'"
                </blockquote>
                <cite className="text-primary-200 text-sm font-semibold mt-2 block not-italic">
                  — Jaś, 12 lat
                </cite>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* School section */}
      <section className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="bg-white rounded-4xl shadow-card border border-purple-100 p-8 md:p-12 text-center"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <GraduationCap className="w-16 h-16 text-primary-600 mx-auto mb-6" aria-hidden="true" />
            <h2 className="text-2xl font-black text-gray-900 mb-4">
              Szkoła i nauka 📚
            </h2>
            <p className="text-gray-600 font-semibold leading-relaxed max-w-2xl mx-auto mb-6">
              Chodzę do 6 klasy szkoły podstawowej i uwielbiam lekcje biologii,
              chemii i fizyki. Mój nauczyciel przyrody mówi, że zadaję za dużo
              pytań – ale to chyba dobrze? Biorę też udział w olimpiadach
              przyrodniczych i planuję w przyszłości zostać naukowcem!
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {["Biologia", "Chemia", "Fizyka", "Matematyka", "Informatyka"].map(
                (subject) => (
                  <span
                    key={subject}
                    className="bg-primary-50 text-primary-700 font-bold text-sm px-4 py-2 rounded-full"
                  >
                    {subject}
                  </span>
                )
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Music teaser */}
      <section className="py-12 px-4 pb-20">
        <div className="max-w-4xl mx-auto">
          <motion.div
            className="bg-gradient-to-br from-secondary-500 to-accent-orange rounded-4xl p-8 text-white text-center shadow-2xl shadow-orange-200/40"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Music className="w-12 h-12 mx-auto mb-4 text-white/90" aria-hidden="true" />
            <h3 className="text-2xl font-black mb-3">Bonus: Gram też na gitarze! 🎸</h3>
            <p className="text-white/85 font-semibold max-w-lg mx-auto">
              Uczę się gitara od 2 lat. Potrafię zagrać kilkanaście piosenek i
              planuję nagrać kiedyś własną piosenkę o nauce. Może połączę to z
              YouTube?
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
