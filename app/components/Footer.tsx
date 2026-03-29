"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="relative mt-32 text-white">

      {/* 🌈 TOP GLOW LINE */}
      <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-cyan-400 to-transparent opacity-40" />

      {/* 💎 MAIN */}
      <div className="max-w-7xl mx-auto px-6 md:px-16 py-14">

        <div className="grid md:grid-cols-3 gap-12 items-start">

          {/* 🧑‍💻 BRAND */}
          <div className="space-y-4">
            <h2 className="text-2xl font-bold 
            bg-gradient-to-r from-cyan-400 to-blue-500 
            bg-clip-text text-transparent">
              Sanjiv Raaj
            </h2>

            <p className="text-gray-400 text-sm leading-relaxed max-w-sm">
              Building modern apps with Flutter, React & AI.
              Passionate about crafting smooth and scalable digital experiences.
            </p>
          </div>

          {/* 🔗 LINKS */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-300 tracking-wide">
              Quick Links
            </h3>

            <ul className="space-y-2 text-sm">
              {["home", "about", "skills", "projects", "contact"].map((item, i) => (
                <li key={i}>
                  <a
                    href={`#${item}`}
                    className="text-gray-400 hover:text-cyan-400 transition relative group"
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}

                    {/* 🔥 UNDERLINE ANIMATION */}
                    <span className="absolute left-0 bottom-0 h-[1px] w-0 
                    bg-cyan-400 transition-all duration-300 group-hover:w-full" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* 🌐 SOCIAL */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-gray-300 tracking-wide">
              Connect
            </h3>

            <div className="flex gap-4 flex-wrap">

              <a
                href="https://github.com/sanjivraa/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg 
                bg-white/5 border border-white/10
                hover:bg-white/10 hover:border-cyan-400/40
                hover:shadow-[0_0_12px_rgba(56,189,248,0.3)]
                transition"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/mcasanjiv/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 rounded-lg 
                bg-white/5 border border-white/10
                hover:bg-white/10 hover:border-cyan-400/40
                hover:shadow-[0_0_12px_rgba(56,189,248,0.3)]
                transition"
              >
                LinkedIn
              </a>

            </div>
          </div>

        </div>

        {/* 🔥 BOTTOM */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mt-12 pt-6 border-t border-white/10 text-center text-sm text-gray-500"
        >
          © {new Date().getFullYear()} Sanjiv Raaj. All rights reserved.
        </motion.div>

      </div>
    </footer>
  );
}