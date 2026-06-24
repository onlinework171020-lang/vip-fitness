"use client";

import { motion } from "framer-motion";
import { Instagram } from "lucide-react";

const TRAINERS = [
  {
    name: "Vikram Rathore",
    role: "Head Strength Coach",
    img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Ankit Sharma",
    role: "Personal Trainer",
    img: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Priya Yadav",
    role: "Aerobics & Functional",
    img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=800&auto=format&fit=crop",
  },
  {
    name: "Rohit Malik",
    role: "Nutrition & Conditioning",
    img: "https://images.unsplash.com/photo-1567013127542-490d757e51fc?q=80&w=800&auto=format&fit=crop",
  },
];

export default function Trainers() {
  return (
    <section id="trainers" className="relative bg-vip-charcoal py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="section-label">Meet The Team</p>
          <h2 className="font-display text-4xl md:text-6xl mt-4 uppercase">
            Elite <span className="text-vip-red">Trainers</span>
          </h2>
          <p className="text-gray-400 mt-4">
            Certified coaches who live and breathe fitness, ready to guide
            every step of your journey.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {TRAINERS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="relative rounded-2xl overflow-hidden group"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src={t.img}
                  alt={`${t.name}, ${t.role} at VIP Fitness`}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 p-5 w-full">
                <h3 className="font-display text-lg uppercase">{t.name}</h3>
                <p className="text-vip-red text-xs uppercase tracking-widest mt-1">
                  {t.role}
                </p>
              </div>
              <a
                href="#"
                className="absolute top-4 right-4 w-9 h-9 rounded-full glass-strong flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                aria-label={`${t.name} Instagram`}
              >
                <Instagram size={16} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
