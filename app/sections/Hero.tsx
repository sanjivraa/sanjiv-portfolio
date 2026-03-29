"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

type Particle = {
  top: string;
  left: string;
};

export default function Hero() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);

    const generated = Array.from({ length: 25 }).map(() => ({
      top: `${Math.random() * 100}%`,
      left: `${Math.random() * 100}%`,
    }));

    setParticles(generated);
  }, []);

  return (
    <section
      id="home" // 🔥 IMPORTANT FOR NAVIGATION
      className="relative min-h-screen flex items-center px-6 md:px-16"
    >

      {/* ✨ PARTICLES */}
      {mounted && (
        <div className="absolute inset-0 pointer-events-none">
          {particles.map((p, i) => (
            <span
              key={i}
              className="absolute w-[2px] h-[2px] bg-white/30 rounded-full animate-pulse"
              style={{
                top: p.top,
                left: p.left,
              }}
            />
          ))}
        </div>
      )}

      {/* CONTENT */}
      <div className="relative z-10 max-w-5xl">

        {/* 🔥 TAG */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="inline-flex items-center gap-2 px-5 py-2 mb-6 rounded-full 
          border border-blue-500/30 bg-blue-500/10 backdrop-blur-md text-blue-300"
        >
          🚀 Flutter Developer Portfolio
        </motion.div>

        {/* 🔥 HEADING */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold leading-tight"
        >
          <span className="text-white/80">Building Beautiful</span> <br />
          <span className="text-white/80">Cross-Platform </span>
          <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400 bg-clip-text text-transparent">
            Apps
          </span>
        </motion.h1>

        {/* 🔥 DESC */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-6 text-lg text-gray-300 max-w-xl"
        >
          I build high-performance Flutter apps with clean UI, smooth animations,
          and scalable architecture for Android and iOS.
        </motion.p>

        {/* 🔥 BUTTONS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-10 flex gap-4 flex-wrap"
        >
          {/* VIEW PROJECTS */}
          <a
            href="#projects"
            className="px-8 py-3 rounded-xl 
            bg-gradient-to-r from-blue-500 to-cyan-400 
            hover:scale-105 transition"
          >
            View Projects →
          </a>

          {/* CONTACT */}
          <a
            href="#contact"
            className="px-8 py-3 rounded-xl 
            border border-white/20 
            hover:bg-white hover:text-black transition"
          >
            Contact Me
          </a>
        </motion.div>

      </div>
    </section>
  );
}