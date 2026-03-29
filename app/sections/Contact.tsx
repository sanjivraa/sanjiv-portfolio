"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import emailjs from "emailjs-com";

export default function Contact() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState("");

  const handleSubmit = (e: any) => {
    e.preventDefault();

    setLoading(true);
    setSuccess("");

    emailjs
      .sendForm(
        "service_2epsmc8",   // 🔥 replace
        "template_5vyqsvl",  // 🔥 replace
        e.target,
        "XeyrnWl_T-PiRdv09"    // 🔥 replace
      )
      .then(
        () => {
          setLoading(false);
          setSuccess("✅ Message sent successfully!");
          e.target.reset();
        },
        () => {
          setLoading(false);
          setSuccess("❌ Failed to send. Try again.");
        }
      );
  };

  return (
    <section id="contact" className="py-28 px-6 md:px-16 text-white relative overflow-hidden">
      <div className="max-w-6xl mx-auto">

        {/* TITLE */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-5xl font-bold mb-16
          bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent"
        >
          Contact Me
        </motion.h2>

        {/* CARD */}
        <div className="grid md:grid-cols-2 gap-10
        bg-white/5 backdrop-blur-xl border border-white/10
        rounded-3xl p-8 relative overflow-hidden">

          {/* SHINE */}
          <div className="shine-effect absolute inset-0" />

          {/* LEFT */}
          <div className="space-y-6">

            <h3 className="text-2xl font-semibold">
              Let's Work Together 🚀
            </h3>

            <p className="text-gray-400">
              Open for freelance, internships & full-time roles.
            </p>

            <div className="space-y-3 text-sm">
              <p>📧 <span className="text-cyan-400">mastersanjiv123@gmail.com</span></p>
              <p>📱 <span className="text-cyan-400">+91 6382303559</span></p>
              <p>📍 <span className="text-cyan-400">Tamil Nadu, India</span></p>
            </div>

          </div>

          {/* FORM */}
          <form onSubmit={handleSubmit} className="space-y-5">

            <input
              type="text"
              name="user_name"
              placeholder="Your Name"
              required
              className="w-full px-4 py-3 rounded-lg
              bg-white/5 border border-white/10
              focus:border-cyan-400 outline-none"
            />

            <input
              type="email"
              name="user_email"
              placeholder="Your Email"
              required
              className="w-full px-4 py-3 rounded-lg
              bg-white/5 border border-white/10
              focus:border-cyan-400 outline-none"
            />

            <textarea
              name="message"
              rows={4}
              placeholder="Your Message"
              required
              className="w-full px-4 py-3 rounded-lg
              bg-white/5 border border-white/10
              focus:border-cyan-400 outline-none resize-none"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3 rounded-lg
              bg-gradient-to-r from-cyan-400 to-blue-500
              text-black font-semibold
              hover:scale-105 transition"
            >
              {loading ? "Sending..." : "Send Message"}
            </button>

            {/* STATUS */}
            {success && (
              <p className="text-sm text-center mt-2 text-cyan-400">
                {success}
              </p>
            )}

          </form>

        </div>

      </div>
    </section>
  );
}