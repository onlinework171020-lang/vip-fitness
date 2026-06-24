"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Dumbbell } from "lucide-react";

const LINKS = [
  { href: "#home", label: "Home" },
  { href: "#services", label: "Services" },
  { href: "#trainers", label: "Trainers" },
  { href: "#transformations", label: "Results" },
  { href: "#pricing", label: "Membership" },
  { href: "#testimonials", label: "Reviews" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled ? "glass-strong py-3" : "bg-transparent py-5"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-2 group">
          <span className="w-9 h-9 rounded-full bg-vip-red flex items-center justify-center group-hover:rotate-12 transition-transform">
            <Dumbbell size={18} className="text-white" />
          </span>
          <span className="font-display text-xl tracking-wide">
            VIP <span className="text-vip-red">FITNESS</span>
          </span>
        </a>

        <ul className="hidden lg:flex items-center gap-8 text-sm font-semibold uppercase tracking-wide text-gray-300">
          {LINKS.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="relative hover:text-white transition-colors after:absolute after:-bottom-2 after:left-0 after:h-[2px] after:w-0 after:bg-vip-red after:transition-all hover:after:w-full"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#pricing"
          className="hidden lg:inline-block btn-primary text-sm font-bold uppercase tracking-wider px-6 py-2.5 rounded-full text-white"
        >
          Join Now
        </a>

        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 text-white"
          aria-label="Toggle menu"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden overflow-hidden glass-strong mt-2"
          >
            <ul className="flex flex-col px-6 py-4 gap-4 text-base font-semibold uppercase">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    onClick={() => setOpen(false)}
                    className="block py-1 text-gray-200 hover:text-vip-red"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
              <a
                href="#pricing"
                onClick={() => setOpen(false)}
                className="btn-primary text-center text-sm font-bold uppercase tracking-wider px-6 py-3 rounded-full text-white mt-2"
              >
                Join Now
              </a>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
