"use client";

import { motion } from "framer-motion";

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/919729505193"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with VIP Fitness on WhatsApp"
      initial={{ opacity: 0, scale: 0 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, type: "spring", stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full bg-[#25D366] flex items-center justify-center shadow-2xl shadow-black/50"
    >
      <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-40" />
      <svg viewBox="0 0 32 32" className="w-7 h-7 relative z-10" fill="white">
        <path d="M16.04 2.667C8.69 2.667 2.722 8.61 2.722 15.94c0 2.764.83 5.336 2.252 7.483L3 29.333l6.094-1.94a13.2 13.2 0 0 0 6.946 1.953c7.35 0 13.318-5.943 13.318-13.273S23.39 2.667 16.04 2.667zm0 24.077a10.93 10.93 0 0 1-5.764-1.61l-.413-.246-4.04 1.286 1.31-3.94-.27-.41a10.78 10.78 0 0 1-1.72-5.884c0-6.044 4.94-10.96 11.025-10.96 6.083 0 11.024 4.916 11.024 10.96 0 6.045-4.94 10.804-11.152 10.804zm6.04-8.166c-.33-.166-1.95-.962-2.252-1.073-.302-.11-.523-.166-.744.166-.22.33-.85 1.073-1.04 1.293-.193.22-.385.248-.715.083-1.93-.964-3.193-1.72-4.46-3.9-.337-.578.337-.537.964-1.788.106-.22.053-.412-.054-.578-.106-.166-.964-2.32-1.32-3.176-.35-.84-.706-.727-.964-.74-.247-.013-.53-.013-.812-.013-.282 0-.74.106-1.13.523-.39.418-1.49 1.456-1.49 3.55s1.524 4.122 1.736 4.41c.213.288 2.91 4.434 7.05 6.04 3.49 1.35 3.49.9 4.13.84.64-.06 2.082-.85 2.376-1.674.295-.823.295-1.53.207-1.674-.087-.143-.317-.23-.647-.396z" />
      </svg>
    </motion.a>
  );
}
