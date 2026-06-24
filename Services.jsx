"use client";

import { motion } from "framer-motion";
import {
  Dumbbell,
  HeartPulse,
  Users,
  Flame,
  Trophy,
  Salad,
} from "lucide-react";

const SERVICES = [
  {
    icon: Dumbbell,
    title: "Weight Training",
    desc: "Free weights, machines & power racks for strength athletes of every level.",
  },
  {
    icon: HeartPulse,
    title: "Cardio & Aerobics",
    desc: "High-energy aerobics classes and a full line of cardio equipment.",
  },
  {
    icon: Users,
    title: "Personal Training",
    desc: "1-on-1 coaching with certified trainers tailored to your goals.",
  },
  {
    icon: Trophy,
    title: "Adult Sports",
    desc: "Competitive group sessions to build agility, stamina and team spirit.",
  },
  {
    icon: Flame,
    title: "Fat Loss Programs",
    desc: "Structured cutting programs combining training intensity with diet plans.",
  },
  {
    icon: Salad,
    title: "Diet & Nutrition",
    desc: "Custom nutrition plans designed around your training split and goals.",
  },
];

export default function Services() {
  return (
    <section id="services" className="relative bg-vip-black py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="section-label">What We Offer</p>
          <h2 className="font-display text-4xl md:text-6xl mt-4 uppercase">
            Built for Every <span className="text-vip-red">Goal</span>
          </h2>
          <p className="text-gray-400 mt-4">
            From your first rep to your competition stage — every service at
            VIP Fitness is engineered around results.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.div
                key={s.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.1 }}
                className="glass rounded-2xl p-8 group hover:-translate-y-2 transition-transform duration-300 hover:border-vip-red/40"
              >
                <div className="w-14 h-14 rounded-xl bg-vip-red/10 flex items-center justify-center mb-6 group-hover:bg-vip-red transition-colors">
                  <Icon className="text-vip-red group-hover:text-white transition-colors" size={26} />
                </div>
                <h3 className="font-display text-xl uppercase mb-2">
                  {s.title}
                </h3>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {s.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
