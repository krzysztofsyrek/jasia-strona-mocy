"use client";

import { motion } from "framer-motion";

export default function HeroBlobs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {/* Large purple blob - top left */}
      <motion.div
        className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-30"
        style={{
          background:
            "radial-gradient(ellipse at center, #7c3aed 0%, #a855f7 40%, transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{
          x: [0, 30, -20, 0],
          y: [0, -50, 20, 0],
          scale: [1, 1.1, 0.9, 1],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      />

      {/* Yellow blob - top right */}
      <motion.div
        className="absolute -top-16 -right-16 w-80 h-80 rounded-full opacity-25"
        style={{
          background:
            "radial-gradient(ellipse at center, #f59e0b 0%, #fbbf24 40%, transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{
          x: [0, -30, 20, 0],
          y: [0, 50, -20, 0],
          scale: [1, 0.9, 1.1, 1],
        }}
        transition={{
          duration: 9,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 2,
        }}
      />

      {/* Pink blob - middle left */}
      <motion.div
        className="absolute top-1/2 -left-24 w-64 h-64 rounded-full opacity-20"
        style={{
          background:
            "radial-gradient(ellipse at center, #ec4899 0%, #f472b6 40%, transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{
          x: [0, 40, -10, 0],
          y: [0, -30, 40, 0],
          scale: [1, 1.2, 0.85, 1],
        }}
        transition={{
          duration: 11,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 4,
        }}
      />

      {/* Blue blob - bottom right */}
      <motion.div
        className="absolute bottom-0 right-0 w-72 h-72 rounded-full opacity-20"
        style={{
          background:
            "radial-gradient(ellipse at center, #3b82f6 0%, #60a5fa 40%, transparent 70%)",
          filter: "blur(40px)",
        }}
        animate={{
          x: [0, -40, 20, 0],
          y: [0, -30, 40, 0],
          scale: [1, 0.95, 1.15, 1],
        }}
        transition={{
          duration: 13,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1,
        }}
      />

      {/* Small orange blob - center */}
      <motion.div
        className="absolute top-1/3 right-1/3 w-48 h-48 rounded-full opacity-15"
        style={{
          background:
            "radial-gradient(ellipse at center, #f97316 0%, #fb923c 40%, transparent 70%)",
          filter: "blur(30px)",
        }}
        animate={{
          x: [0, 20, -30, 0],
          y: [0, 40, -20, 0],
          scale: [1, 1.3, 0.8, 1],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 3,
        }}
      />

      {/* Decorative floating SVG shapes */}
      <motion.svg
        className="absolute top-24 right-32 w-12 h-12 text-primary-400 opacity-40"
        viewBox="0 0 100 100"
        fill="currentColor"
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      >
        <polygon points="50,5 95,75 5,75" />
      </motion.svg>

      <motion.svg
        className="absolute bottom-32 left-24 w-8 h-8 text-secondary-400 opacity-50"
        viewBox="0 0 100 100"
        fill="currentColor"
        animate={{ rotate: -360 }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
      >
        <rect x="10" y="10" width="80" height="80" rx="15" />
      </motion.svg>

      <motion.svg
        className="absolute top-1/2 left-1/2 w-6 h-6 text-accent-pink opacity-40"
        viewBox="0 0 100 100"
        fill="currentColor"
        animate={{ scale: [1, 1.5, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
      >
        <circle cx="50" cy="50" r="45" />
      </motion.svg>

      <motion.svg
        className="absolute top-20 left-1/3 w-10 h-10 text-primary-300 opacity-35"
        viewBox="0 0 100 100"
        fill="currentColor"
        animate={{
          y: [0, -20, 0],
          rotate: [0, 45, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 1.5,
        }}
      >
        <polygon points="50,0 61,35 98,35 68,57 79,91 50,70 21,91 32,57 2,35 39,35" />
      </motion.svg>
    </div>
  );
}
