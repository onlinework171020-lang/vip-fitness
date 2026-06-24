"use client";

import { motion } from "framer-motion";

const TRANSFORMS = [
  {
    name: "Suresh K.",
    detail: "Lost 18kg in 6 months",
    img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Neha R.",
    detail: "Gained strength & confidence",
    img: "https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Manish T.",
    detail: "Built 7kg lean muscle",
    img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Komal S.",
    detail: "Postpartum body recomposition",
    img: "https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Deepak V.",
    detail: "Marathon-ready conditioning",
    img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=900&auto=format&fit=crop",
  },
  {
    name: "Anjali M.",
    detail: "First competition stage-ready",
    img: "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=900&auto=format&fit=crop",
  },
];

export default function Transformations() {
  return (
    <section
      id="transformations"
      className="relative bg-vip-black py-28 px-6 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="section-label">Real Results</p>
          <h2 className="font-display text-4xl md:text-6xl mt-4 uppercase">
            Member <span className="text-vip-red">Transformations</span>
          </h2>
          <p className="text-gray-400 mt-4">
            Every body tells a story. Here's what dedication at VIP Fitness
            looks like.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {TRANSFORMS.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, scale: 0.92 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
              className="relative rounded-xl overflow-hidden aspect-square group"
            >
              <img
                src={t.img}
                alt={`${t.name} transformation — ${t.detail}`}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />
              <div className="absolute bottom-0 p-4">
                <p className="font-bold text-sm">{t.name}</p>
                <p className="text-vip-red text-xs">{t.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
