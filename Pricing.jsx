"use client";

import { motion } from "framer-motion";
import { Check, Crown } from "lucide-react";

const PLANS = [
  {
    name: "Starter",
    price: "1,499",
    period: "/month",
    features: [
      "Full gym floor access",
      "Cardio & weight training",
      "Locker access",
      "Standard hours (6am–9pm)",
    ],
    highlight: false,
  },
  {
    name: "VIP Elite",
    price: "2,999",
    period: "/month",
    features: [
      "Everything in Starter",
      "2 personal training sessions/week",
      "Aerobics & group classes",
      "Diet & nutrition plan",
      "Priority equipment access",
    ],
    highlight: true,
  },
  {
    name: "Annual Pro",
    price: "24,999",
    period: "/year",
    features: [
      "Everything in VIP Elite",
      "Unlimited personal training",
      "Free supplements consultation",
      "Guest passes x4 / month",
      "Transformation tracking",
    ],
    highlight: false,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="relative bg-vip-charcoal py-28 px-6">
      <div className="absolute inset-0 bg-red-glow opacity-50" />
      <div className="relative max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="section-label">Membership</p>
          <h2 className="font-display text-4xl md:text-6xl mt-4 uppercase">
            Choose Your <span className="text-vip-red">Plan</span>
          </h2>
          <p className="text-gray-400 mt-4">
            No hidden fees. Cancel anytime. Pick the plan that matches your
            ambition.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-start">
          {PLANS.map((p, i) => (
            <motion.div
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.12 }}
              className={`relative rounded-2xl p-8 ${
                p.highlight
                  ? "glass-strong border-2 border-vip-red scale-[1.03] md:-translate-y-3"
                  : "glass"
              }`}
            >
              {p.highlight && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-center gap-1 bg-vip-red text-white text-xs font-bold uppercase px-4 py-1.5 rounded-full">
                  <Crown size={12} /> Most Popular
                </div>
              )}
              <h3 className="font-display text-2xl uppercase">{p.name}</h3>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-lg text-gray-400">₹</span>
                <span className="font-display text-5xl">{p.price}</span>
                <span className="text-gray-400 text-sm">{p.period}</span>
              </div>
              <ul className="mt-6 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-start gap-2 text-sm text-gray-300">
                    <Check size={16} className="text-vip-red mt-0.5 shrink-0" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#contact"
                className={`mt-8 block text-center py-3 rounded-full font-bold uppercase tracking-wider text-sm ${
                  p.highlight
                    ? "btn-primary text-white"
                    : "border border-white/20 hover:border-vip-red hover:text-vip-red transition-colors"
                }`}
              >
                Get Started
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
