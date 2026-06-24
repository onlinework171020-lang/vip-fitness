"use client";

import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const REVIEWS = [
  {
    name: "Suresh Kumar",
    text: "Best gym in Rewari, hands down. The trainers actually track your progress and push you in the right way.",
    rating: 5,
  },
  {
    name: "Neha Rani",
    text: "Clean equipment, great aerobics classes, and a really motivating environment. Highly recommend VIP Fitness.",
    rating: 5,
  },
  {
    name: "Manish Tanwar",
    text: "Joined for weight training and saw visible results in 3 months. The personal training sessions are worth every rupee.",
    rating: 4,
  },
  {
    name: "Komal Sharma",
    text: "Friendly staff, flexible timings and a genuinely supportive community. My favorite part of the day.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="relative bg-vip-black py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="section-label">Member Voices</p>
          <h2 className="font-display text-4xl md:text-6xl mt-4 uppercase">
            What Our <span className="text-vip-red">Members Say</span>
          </h2>
          <div className="flex items-center justify-center gap-2 mt-4">
            <div className="flex gap-0.5 text-vip-gold">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star key={i} size={16} fill="currentColor" strokeWidth={0} />
              ))}
            </div>
            <span className="text-gray-400 text-sm">4.6 out of 5 (12 reviews)</span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {REVIEWS.map((r, i) => (
            <motion.div
              key={r.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: (i % 2) * 0.12 }}
              className="glass rounded-2xl p-8 relative"
            >
              <Quote className="text-vip-red/30 mb-4" size={32} />
              <p className="text-gray-200 leading-relaxed">{r.text}</p>
              <div className="flex items-center justify-between mt-6">
                <p className="font-display uppercase text-sm">{r.name}</p>
                <div className="flex gap-0.5 text-vip-gold">
                  {Array.from({ length: r.rating }).map((_, j) => (
                    <Star key={j} size={13} fill="currentColor" strokeWidth={0} />
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
