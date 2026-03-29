"use client";

import { motion } from "framer-motion";

const skills = [
  { name: "Flutter", level: 90 },
  { name: "Dart", level: 90 },
  { name: "Firebase", level: 70 },
  { name: "React", level: 70 },
  { name: "HTML", level: 90 },
  { name: "CSS", level: 90 },
  { name: "JavaScript", level: 70 },
  { name: "Git & GitHub", level: 70 },
];

export default function Skills() {
  return (
    <section id="skills" className="py-28 px-6 md:px-16 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto">

        {/* HEADER */}
        <h2 className="text-4xl font-bold text-cyan-400 mb-14 text-center md:text-left">
          Skills
        </h2>

        {/* GLASS CARD */}
        <div className="relative rounded-3xl p-[1px] overflow-hidden">

          {/* BORDER */}
          <div className="absolute inset-0 rounded-3xl 
            bg-gradient-to-r from-white/20 via-white/5 to-white/20 opacity-30" />

          {/* SHINE */}
          <div className="shine-effect" />

          {/* CONTENT */}
          <div className="relative grid md:grid-cols-2 gap-8 p-8 md:p-12 rounded-3xl
            bg-gradient-to-br from-white/10 via-white/5 to-transparent
            backdrop-blur-3xl border border-white/10">

            {skills.map((skill, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="group relative p-5 rounded-xl 
                bg-white/10 border border-white/20 
                hover:bg-white/20 transition duration-300"
              >

                {/* HOVER LIGHT */}
                <div className="absolute inset-0 rounded-xl 
                  bg-gradient-to-r from-white/20 via-transparent to-white/10 
                  opacity-0 group-hover:opacity-100 transition" />

                <div className="relative flex justify-between items-center mb-3">

                  {/* NAME */}
                  <h3 className="text-lg font-medium">
                    {skill.name}
                  </h3>

                  {/* % */}
                  <span className="text-xs text-cyan-400 border border-cyan-400/30 px-2 py-1 rounded-md">
                    {skill.level}%
                  </span>

                </div>

                {/* PROGRESS BAR */}
                <div className="relative w-full h-2 bg-white/10 rounded-full overflow-hidden">

                  {/* Animated fill */}
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    transition={{ duration: 1.2, ease: "easeOut" }}
                    viewport={{ once: true }}
                    className="h-full bg-gradient-to-r from-cyan-400 to-blue-500"
                  />

                  {/* Moving shine inside bar */}
                  <div className="absolute inset-0 overflow-hidden">
                    <div className="progress-shine" />
                  </div>

                </div>

              </motion.div>
            ))}

          </div>
        </div>
      </div>
    </section>
  );
}