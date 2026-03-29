"use client";

import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

const projects = [
  {
    title: "Luxury X",
    desc: "Developed a full-stack Flutter e-commerce app with authentication, cart and payment integration",
    image: "/project1.png",
    tech: ["Flutter", "Firebase", "UI/UX"],
    live: "#",
    github: "https://github.com/sanjivraa/flutter-ecommerce-app",
    type: "mobile",
  },
  {
    title: "AI Dashboard",
    desc: "Built an AI-powered ad performance prediction app using Flutter + Python ML backend. Integrated machine learning model to predict CTR with real-time analytics.",
    image: "/project2.png",
    tech: ["React", "Node.js", "MySQL"],
    live: "#",
    github: "#",
    type: "web",
  },
  {
    title: "Buliting Project",
    desc: "Using Flutter and API Integration.",
    image: "/project3.png",
    tech: ["Next.js", "Tailwind", "Framer Motion"],
    live: "#",
    github: "#",
    type: "web",
  },
];

export default function Projects() {
  const [index, setIndex] = useState<number | null>(null);

  const selected = index !== null ? projects[index] : null;

  const next = () => setIndex((prev) => (prev! + 1) % projects.length);
  const prev = () =>
    setIndex((prev) => (prev! - 1 + projects.length) % projects.length);

  return (
    <section id="projects" className="py-28 px-6 md:px-16 text-white">
      <div className="max-w-7xl mx-auto">

        {/* 🔥 TITLE */}
        <h2 className="text-5xl font-bold mb-16
        bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Projects
        </h2>

        {/* GRID */}
        <div className="grid md:grid-cols-3 gap-10">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              onClick={() => setIndex(i)}
              className="cursor-pointer rounded-3xl overflow-hidden
              bg-white/5 backdrop-blur-xl border border-white/10
              hover:shadow-xl transition"
            >
              <div className="relative h-52">
                <Image
                  src={project.image}
                  alt="project"
                  fill
                  className="object-cover"
                />
              </div>

              <div className="p-5">
                <h3 className="text-lg font-semibold">
                  {project.title}
                </h3>
                <p className="text-sm text-gray-400 mt-2">
                  {project.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* 🔥 MODAL */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 bg-black/80 backdrop-blur-xl z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIndex(null)}
          >

            <motion.div
              onClick={(e) => e.stopPropagation()}
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-6xl rounded-3xl overflow-hidden
              bg-white/10 backdrop-blur-2xl border border-white/10
              grid md:grid-cols-2 relative"
            >

              {/* 🔄 NAV BUTTONS */}
              <button
                onClick={prev}
                className="absolute left-2 top-1/2 -translate-y-1/2 z-10
                bg-white/10 px-3 py-2 rounded-full"
              >
                ◀
              </button>

              <button
                onClick={next}
                className="absolute right-2 top-1/2 -translate-y-1/2 z-10
                bg-white/10 px-3 py-2 rounded-full"
              >
                ▶
              </button>

              {/* 🖼 IMAGE / MOCKUP */}
              <div className="flex items-center justify-center bg-black/40 p-6">

                {selected.type === "mobile" ? (
                  /* 📱 PHONE FRAME */
                  <div className="w-[260px] h-[520px]  border border-white/20 overflow-hidden shadow-xl bg-black">
                    <div className="relative w-full h-full">
                      <Image
                        src={selected.image}
                        alt="app"
                        fill
                        className="object-cover"
                      />
                    </div>
                  </div>
                ) : (
                  /* 🌐 FULL IMAGE */
                  <div className="relative w-full h-[350px]">
                    <Image
                      src={selected.image}
                      alt="project"
                      fill
                      className="object-contain"
                    />
                  </div>
                )}

              </div>

              {/* 📄 DETAILS */}
              <div className="p-8 flex flex-col justify-center">

                <h3 className="text-3xl font-bold">
                  {selected.title}
                </h3>

                <p className="text-gray-300 mt-4">
                  {selected.desc}
                </p>

                {/* TECH */}
                <div className="flex flex-wrap gap-2 mt-6">
                  {selected.tech.map((t, i) => (
                    <span
                      key={i}
                      className="text-xs px-3 py-1 rounded-md
                      bg-white/10 border border-white/20"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                {/* BUTTONS */}
                <div className="flex gap-3 mt-8">

                  <a
                    href={selected.live}
                    target="_blank"
                    className="px-4 py-2 rounded-lg 
                    bg-cyan-500/20 text-cyan-400 border border-cyan-400/30"
                  >
                    Live
                  </a>

                  <a
  href={selected.github}
  target="_blank"
  rel="noopener noreferrer"
  className="px-4 py-2 rounded-lg 
  bg-white/10 border border-white/20 
  hover:bg-white/20 transition"
>
  GitHub
</a>

                </div>

              </div>

            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
}