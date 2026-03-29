"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section
      id="about" // ✅ IMPORTANT (for footer/nav scroll)
      className="py-28 px-6 md:px-16 text-white relative"
    >
      <div className="max-w-7xl mx-auto">

        {/* 🔥 HEADER */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-cyan-400 mb-14 text-center md:text-left"
        >
          About Me
        </motion.h2>

        {/* 💎 GLASS CARD */}
        <div className="relative rounded-3xl p-[1px] overflow-hidden">

          {/* BORDER */}
          <div className="absolute inset-0 rounded-3xl 
            bg-gradient-to-r from-white/20 via-white/5 to-white/20 opacity-30" />

          {/* ✨ SHINE */}
          <div className="shine-effect" />

          {/* CONTENT */}
          <div className="relative grid md:grid-cols-3 gap-12 p-8 md:p-12 rounded-3xl
            bg-gradient-to-br from-white/10 via-white/5 to-transparent
            backdrop-blur-3xl border border-white/10">

            {/* 🧑 PROFILE */}
            <div className="flex flex-col items-center text-center">

              <div className="relative w-36 h-36 mb-6">

                {/* GLOW */}
                <div className="absolute inset-0 rounded-full bg-white/10 blur-xl" />

                {/* RING */}
                <div className="absolute inset-0 rounded-full border border-white/20" />

                {/* IMAGE */}
                <Image
                  src="/profile.jpg"
                  alt="profile"
                  fill
                  sizes="144px" // ✅ FIX WARNING
                  className="rounded-full object-cover"
                />
              </div>

              <h3 className="text-2xl font-semibold">
                R. Sanjiv Raaj
              </h3>

              <p className="text-gray-400 text-sm mt-2">
                Flutter Developer • Frontend Engineer 🚀
              </p>

              <span className="mt-4 px-4 py-1 text-xs rounded-full 
                bg-green-500/20 text-green-400 border border-green-400/30">
                Available for Opportunities
              </span>
            </div>

            {/* 🧠 ABOUT */}
            <div className="flex flex-col justify-center text-gray-300 leading-relaxed text-center md:text-left">

              <p>
                I specialize in building high-performance mobile and web applications
                using Flutter, Firebase, and modern frontend technologies.
              </p>

              <p className="mt-4 text-gray-400">
                Currently pursuing MCA, with a strong focus on scalable UI,
                seamless user experiences, and AI-driven solutions.
              </p>

              <p className="mt-4 text-gray-400">
                Passionate about transforming ideas into real-world digital products.
              </p>

              {/* SKILLS */}
              <div className="flex flex-wrap gap-3 mt-6 justify-center md:justify-start">
                {["Flutter", "Firebase", "React", "Frontend", "AI"].map((skill, i) => (
                  <span
                    key={i}
                    className="px-3 py-1 text-xs rounded-lg 
                    bg-white/10 border border-white/20 
                    hover:bg-white/20 transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {/* 📱 QR SECTION */}
            <div className="flex flex-col gap-6">

              {[
                {
                  title: "Resume",
                  img: "/qr-resume.png",
                  text: "Scan to download CV",
                },
                {
                  title: "LinkedIn",
                  img: "/qr-linkedin.png",
                  text: "Let's connect professionally",
                },
                {
                  title: "GitHub",
                  img: "/qr-github.png",
                  text: "Explore my projects",
                },
              ].map((item, i) => (
                <div
                  key={i}
                  className="group relative p-5 rounded-xl 
                  bg-white/10 border border-white/20 backdrop-blur-xl
                  hover:bg-white/20 transition duration-300"
                >

                  {/* LIGHT REFLECTION */}
                  <div className="absolute inset-0 rounded-xl 
                    bg-gradient-to-r from-white/20 via-transparent to-white/10 
                    opacity-0 group-hover:opacity-100 transition" />

                  <div className="relative flex items-center gap-4">

                    {/* QR IMAGE */}
                    <div className="relative w-16 h-16 border border-white/20 rounded-md overflow-hidden">
                      <Image
                        src={item.img}
                        alt="qr"
                        fill
                        sizes="64px" // ✅ FIX WARNING
                        className="object-cover group-hover:scale-110 transition"
                      />
                    </div>

                    {/* TEXT */}
                    <div>
                      <p className="text-sm font-medium text-white">
                        {item.title}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {item.text}
                      </p>
                    </div>

                  </div>
                </div>
              ))}

            </div>

          </div>
        </div>
      </div>
    </section>
  );
}