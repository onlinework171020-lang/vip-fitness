"use client";

import { motion } from "framer-motion";
import { MapPin, Phone, Clock, Send } from "lucide-react";
import { useState } from "react";

export default function ContactMap() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="contact" className="relative bg-vip-charcoal py-28 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="section-label">Find Us</p>
          <h2 className="font-display text-4xl md:text-6xl mt-4 uppercase">
            Visit <span className="text-vip-red">VIP Fitness</span>
          </h2>
          <p className="text-gray-400 mt-4">
            1, Kaluwas Rd, near SBI Bank, Vikas Nagar, Ajay Nagar, Rewari,
            Haryana 123401
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Map */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl overflow-hidden glass min-h-[420px]"
          >
            <iframe
              title="VIP Fitness location map"
              src="https://www.google.com/maps?q=1+Kaluwas+Rd,+Vikas+Nagar,+Ajay+Nagar,+Rewari,+Haryana+123401&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: "420px" }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* Contact form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass rounded-2xl p-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <div className="flex items-start gap-3">
                <Phone size={18} className="text-vip-red mt-0.5" />
                <div>
                  <p className="text-xs text-gray-400 uppercase">Call</p>
                  <p className="text-sm font-semibold">097295 05193</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Clock size={18} className="text-vip-red mt-0.5" />
                <div>
                  <p className="text-xs text-gray-400 uppercase">Hours</p>
                  <p className="text-sm font-semibold">6 AM – 9 PM Daily</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-vip-red mt-0.5" />
                <div>
                  <p className="text-xs text-gray-400 uppercase">Area</p>
                  <p className="text-sm font-semibold">Ajay Nagar, Rewari</p>
                </div>
              </div>
            </div>

            {submitted ? (
              <div className="text-center py-10">
                <p className="font-display text-2xl text-vip-red uppercase">
                  Message Sent
                </p>
                <p className="text-gray-400 mt-2">
                  We'll get back to you within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    required
                    type="text"
                    placeholder="Your Name"
                    className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-vip-red transition-colors"
                  />
                  <input
                    required
                    type="tel"
                    placeholder="Phone Number"
                    className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-vip-red transition-colors"
                  />
                </div>
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-vip-red transition-colors"
                />
                <textarea
                  rows={4}
                  placeholder="Tell us about your fitness goals..."
                  className="w-full bg-black/40 border border-white/10 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-vip-red transition-colors resize-none"
                />
                <button
                  type="submit"
                  className="btn-primary w-full py-3.5 rounded-full font-bold uppercase tracking-wider text-sm flex items-center justify-center gap-2"
                >
                  Send Message <Send size={15} />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
