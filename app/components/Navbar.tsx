"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // 🔥 SCROLL EFFECT
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* 🔝 NAVBAR */}
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-6xl"
      >
        <div
          className={`flex items-center justify-between px-6 py-3 rounded-2xl transition-all duration-300
          ${
            scrolled
              ? "bg-white/10 backdrop-blur-2xl border border-white/20"
              : "bg-white/5 backdrop-blur-xl border border-white/10"
          } shadow-[0_0_30px_rgba(0,0,0,0.3)]`}
        >
          {/* 🔷 LOGO */}
          <h1 className="text-lg font-semibold text-white">Sanjiv</h1>

          {/* 🔗 DESKTOP LINKS */}
          <div className="hidden md:flex gap-8 text-sm text-white/70">
            <a href="#about" className="hover:text-white transition">
              About Us
            </a>
            <a href="#skills" className="hover:text-white transition">
              Skills
            </a>
            <a href="#projects" className="hover:text-white transition">
              Projects
            </a>
            <a href="#education" className="hover:text-white transition">
              Education
            </a>
            <a href="#contact" className="hover:text-white transition">
              Contact Us
            </a>
          </div>

          {/* 🍔 MOBILE MENU BUTTON */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden text-white text-xl"
          >
            ☰
          </button>
        </div>
      </motion.nav>

      {/* 📱 MOBILE MENU */}
      {open && (
        <div className="fixed inset-0 z-40 bg-black/90 backdrop-blur-xl flex flex-col items-center justify-center gap-8 text-white text-lg">
          <a href="#about" onClick={() => setOpen(false)}>
            About Us
          </a>
          <a href="#skills" onClick={() => setOpen(false)}>
            Skills
          </a>
          <a href="#projects" onClick={() => setOpen(false)}>
            Projects
          </a>
          <a href="#education" onClick={() => setOpen(false)}>
            Education
          </a>
          <a href="#contact" onClick={() => setOpen(false)}>
            Contact Us
          </a>
        </div>
      )}
    </>
  );
}