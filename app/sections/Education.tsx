"use client";

import { motion } from "framer-motion";

const education = [
  {
    title: "10th",
    school: "The Modern Academy Matric Higher Secondary School | Namakkal",
    year: "2019",
    color: "from-cyan-400 to-blue-500",
    align: "center",
  },
  {
    title: "12th",
    school: "The Modern Academy Matric Higher Secondary School | Namakkal",
    year: "2021",
    color: "from-pink-400 to-purple-500",
    align: "left",
  },
  {
    title: "UG (B.Sc CS)",
    school: "Muthayammal Memorial College Of Arts And Science | Periyar University",
    year: "2021 - 2024",
    color: "from-green-400 to-emerald-500",
    align: "right",
  },
  {
    title: "PG (MCA)",
    school: "Paavai Engineering College | Pachal",
    year: "2024 - Present",
    color: "from-yellow-400 to-orange-500",
    align: "center",
  },
  {
    title: "Flutter Developer Intern",
    school: "Grow Technology | Salem ",
    year: "DEC 2025 - MAR 2026",
    color: "from-indigo-400 to-blue-600",
    align: "left",
  },
];

export default function Education() {
  return (
    <section id="education" className="py-28 px-6 md:px-16 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* TITLE */}
        <h2 className="text-5xl font-bold mb-16
        bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
          Education
        </h2>

        {/* TIMELINE */}
        <div className="relative">

          {/* LINE */}
          <div className="absolute top-1/2 left-0 w-full h-[2px] bg-white/10" />

          {/* CARDS */}
          <div className="flex flex-wrap md:flex-nowrap justify-between gap-10">

            {education.map((item, i) => {
              const alignStyles =
                item.align === "center"
                  ? "left-1/2 -translate-x-1/2 origin-center group-hover:w-3/4"
                  : item.align === "left"
                  ? "left-0 origin-left group-hover:w-full"
                  : "right-0 origin-right group-hover:w-full";

              return (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 60 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2 }}
                  viewport={{ once: true }}
                  className="relative flex flex-col items-center group"
                >

                  {/* DOT */}
                  <div className="w-4 h-4 bg-cyan-400 rounded-full shadow-[0_0_10px_#22d3ee]" />

                  {/* CARD */}
                  <motion.div
                    whileHover={{ scale: 1.08, rotateX: 5, rotateY: -5 }}
                    className="mt-6 p-6 w-52 rounded-2xl text-center relative
                    bg-white/5 backdrop-blur-xl border border-white/10
                    shadow-xl transition"
                  >

                    <h3 className="text-lg font-semibold">
                      {item.title}
                    </h3>

                    <p className="text-sm text-gray-400 mt-2">
                      {item.school}
                    </p>

                    <span className="text-xs text-cyan-400 mt-3 block">
                      {item.year}
                    </span>

                    {/* 🔥 DIFFERENT UNDERLINE */}
                    <span
                      className={`absolute bottom-0 h-[2px] w-0
                      bg-gradient-to-r ${item.color}
                      ${alignStyles}
                      transition-all duration-500
                      shadow-[0_0_12px_rgba(255,255,255,0.3)]`}
                    />

                  </motion.div>

                </motion.div>
              );
            })}

          </div>

        </div>

      </div>
    </section>
  );
}