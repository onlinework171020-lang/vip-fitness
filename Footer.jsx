import { Dumbbell, Phone, MapPin, Instagram, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-vip-black border-t border-white/10 pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <span className="w-9 h-9 rounded-full bg-vip-red flex items-center justify-center">
              <Dumbbell size={18} className="text-white" />
            </span>
            <span className="font-display text-xl">
              VIP <span className="text-vip-red">FITNESS</span>
            </span>
          </div>
          <p className="text-gray-400 text-sm leading-relaxed">
            Rewari's premier strength &amp; conditioning gym. Built for those
            who refuse to settle.
          </p>
          <div className="flex gap-3 mt-5">
            <a href="#" aria-label="Instagram" className="w-9 h-9 rounded-full glass flex items-center justify-center hover:bg-vip-red transition-colors">
              <Instagram size={16} />
            </a>
            <a href="#" aria-label="Facebook" className="w-9 h-9 rounded-full glass flex items-center justify-center hover:bg-vip-red transition-colors">
              <Facebook size={16} />
            </a>
          </div>
        </div>

        <div>
          <h4 className="font-display uppercase text-sm mb-4 text-white">Quick Links</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li><a href="#services" className="hover:text-vip-red">Services</a></li>
            <li><a href="#trainers" className="hover:text-vip-red">Trainers</a></li>
            <li><a href="#pricing" className="hover:text-vip-red">Membership</a></li>
            <li><a href="#testimonials" className="hover:text-vip-red">Reviews</a></li>
          </ul>
        </div>

        <div>
          <h4 className="font-display uppercase text-sm mb-4 text-white">Hours</h4>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>Mon – Sun: 6:00 AM – 9:00 PM</li>
            <li className="text-vip-red">Open Now</li>
          </ul>
        </div>

        <div>
          <h4 className="font-display uppercase text-sm mb-4 text-white">Contact</h4>
          <ul className="space-y-3 text-sm text-gray-400">
            <li className="flex items-start gap-2">
              <MapPin size={15} className="text-vip-red mt-0.5 shrink-0" />
              1, Kaluwas Rd, Vikas Nagar, Ajay Nagar, Rewari, Haryana 123401
            </li>
            <li className="flex items-center gap-2">
              <Phone size={15} className="text-vip-red shrink-0" />
              097295 05193
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto border-t border-white/10 mt-10 pt-6 flex flex-col sm:flex-row justify-between items-center gap-2">
        <p className="text-xs text-gray-500">
          © {new Date().getFullYear()} VIP Fitness, Rewari. All rights reserved.
        </p>
        <p className="text-xs text-gray-500">Designed for champions 🏋️</p>
      </div>
    </footer>
  );
}
