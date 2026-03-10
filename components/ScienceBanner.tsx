"use client";

import { motion } from "framer-motion";
import { Atom, Zap, FlaskConical, Telescope, Lightbulb, Rocket } from "lucide-react";

const facts = [
  {
    Icon: Atom,
    title: "Ciekawostka naukowa!",
    fact: "Ludzkie ciało zawiera tyle pustej przestrzeni, że gdyby usunąć ją z wszystkich ludzi na Ziemi, zmieścilibyśmy się w kostce cukru!",
    color: "from-violet-500 to-purple-600",
    accent: "#a855f7",
  },
  {
    Icon: Zap,
    title: "Czy wiesz, że...",
    fact: "Błyskawica jest pięć razy gorętsza od powierzchni Słońca! Temperatura pioruna wynosi aż 30 000 stopni Celsjusza.",
    color: "from-yellow-400 to-orange-500",
    accent: "#f59e0b",
  },
  {
    Icon: Telescope,
    title: "Kosmiczna ciekawostka!",
    fact: "Kiedy patrzysz na gwiazdę, widzisz ją taką, jaką była setki lat temu. Światło potrzebuje czasu, żeby do nas dotrzeć!",
    color: "from-blue-500 to-indigo-600",
    accent: "#3b82f6",
  },
];

const currentFact = facts[0];

const floatingIcons = [
  { Icon: Atom, delay: 0, x: "5%", y: "20%" },
  { Icon: Zap, delay: 0.5, x: "15%", y: "70%" },
  { Icon: FlaskConical, delay: 1, x: "75%", y: "15%" },
  { Icon: Telescope, delay: 1.5, x: "85%", y: "65%" },
  { Icon: Lightbulb, delay: 0.8, x: "50%", y: "10%" },
  { Icon: Rocket, delay: 0.3, x: "90%", y: "35%" },
];

export default function ScienceBanner() {
  const { Icon, title, fact, color, accent } = currentFact;

  return (
    <section className="py-16 px-4">
      <div className="max-w-5xl mx-auto">
        <motion.div
          className={`relative overflow-hidden rounded-4xl bg-gradient-to-br ${color} text-white p-8 md:p-12 shadow-2xl`}
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
        >
          {/* Floating background icons */}
          {floatingIcons.map(({ Icon: FloatIcon, delay, x, y }, i) => (
            <motion.div
              key={i}
              className="absolute opacity-15 pointer-events-none"
              style={{ left: x, top: y }}
              animate={{
                y: [0, -15, 0],
                rotate: [0, 15, -15, 0],
              }}
              transition={{
                duration: 4 + i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay,
              }}
            >
              <FloatIcon className="w-8 h-8 text-white" aria-hidden="true" />
            </motion.div>
          ))}

          {/* Background circles */}
          <div
            className="absolute -top-20 -right-20 w-64 h-64 rounded-full opacity-20"
            style={{
              background: "radial-gradient(circle, rgba(255,255,255,0.4) 0%, transparent 70%)",
            }}
          />
          <div
            className="absolute -bottom-16 -left-16 w-48 h-48 rounded-full opacity-15"
            style={{
              background: "radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%)",
            }}
          />

          {/* Content */}
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            {/* Icon area */}
            <motion.div
              className="flex-shrink-0"
              animate={{
                rotate: [0, 10, -10, 0],
                scale: [1, 1.05, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <div className="w-24 h-24 md:w-32 md:h-32 bg-white/20 backdrop-blur rounded-4xl flex items-center justify-center shadow-xl border border-white/30">
                <Icon className="w-12 h-12 md:w-16 md:h-16 text-white" aria-hidden="true" />
              </div>
            </motion.div>

            {/* Text */}
            <div className="text-center md:text-left">
              <motion.div
                className="inline-flex items-center gap-2 bg-white/20 backdrop-blur rounded-full px-4 py-1.5 mb-4"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
              >
                <Lightbulb className="w-4 h-4 text-yellow-200 fill-yellow-200" aria-hidden="true" />
                <span className="text-sm font-extrabold text-white/90 uppercase tracking-wider">
                  {title}
                </span>
              </motion.div>

              <motion.p
                className="text-white text-lg md:text-xl font-bold leading-relaxed max-w-2xl"
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
              >
                {fact}
              </motion.p>

              <motion.p
                className="text-white/70 text-sm font-semibold mt-3"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 }}
              >
                — Jaś wyjaśnia naukę 🔬
              </motion.p>
            </div>
          </div>

          {/* Stars decoration */}
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1.5 h-1.5 bg-white rounded-full pointer-events-none"
              style={{
                left: `${10 + i * 11}%`,
                top: `${15 + (i % 3) * 30}%`,
                opacity: 0.4 + (i % 3) * 0.2,
              }}
              animate={{ opacity: [0.2, 0.8, 0.2], scale: [0.8, 1.2, 0.8] }}
              transition={{
                duration: 2 + i * 0.3,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.2,
              }}
            />
          ))}
        </motion.div>
      </div>
    </section>
  );
}
