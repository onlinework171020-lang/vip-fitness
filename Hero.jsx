"use client";

import { motion } from "framer-motion";
import { Star, MapPin, ArrowDown } from "lucide-react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-vip-black"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop"
          alt="VIP Fitness gym interior with treadmills and cardio equipment"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-vip-black/60 via-vip-black/70 to-vip-black" />
        <div className="absolute inset-0 bg-red-glow" />
      </div>

      {/* Grid lines texture */}
      <div className="absolute inset-0 opacity-[0.04] [background-image:linear-gradient(to_right,#fff_1px,transparent_1px),linear-gradient(to_bottom,#fff_1px,transparent_1px)] [background-size:60px_60px]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-24">
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-2 mb-6"
        >
          <div className="flex gap-0.5 text-vip-gold">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
            ))}
          </div>
          <span className="text-sm text-gray-300 font-medium">
            4.6 Rated · Ajay Nagar, Rewari
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-[14vw] leading-[0.9] sm:text-7xl md:text-8xl lg:text-9xl uppercase"
        >
          <span className="block text-white">FORGE YOUR</span>
          <span className="block text-gradient-red">BEST BODY</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-8 text-gray-300 text-lg md:text-xl max-w-2xl mx-auto"
        >
          Rewari's premier strength &amp; conditioning gym. Elite trainers,
          world-class equipment, and a community built for real results.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#pricing"
            className="btn-primary px-9 py-4 rounded-full font-bold uppercase tracking-wider text-white w-full sm:w-auto text-center"
          >
            Start Your Transformation
          </a>
          <a
            href="#contact"
            className="glass px-9 py-4 rounded-full font-bold uppercase tracking-wider text-white w-full sm:w-auto text-center hover:bg-white/10 transition-colors flex items-center justify-center gap-2"
          >
            <MapPin size={16} className="text-vip-red" /> Visit Us
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-16 grid grid-cols-3 max-w-lg mx-auto gap-6 border-t border-white/10 pt-8"
        >
          {[
            ["500+", "Members"],
            ["12+", "Trainers"],
            ["7", "Days a Week"],
          ].map(([num, label]) => (
            <div key={label}>
              <p className="font-display text-3xl text-white">{num}</p>
              <p className="text-xs uppercase tracking-widest text-gray-400 mt-1">
                {label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#services"
        animate={{ y: [0, 8, 0] }}
        transition={{ repeat: Infinity, duration: 1.8 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-400 hover:text-vip-red z-10"
        aria-label="Scroll down"
      >
        <ArrowDown size={26} />
      </motion.a>
    </section>
  );
}
