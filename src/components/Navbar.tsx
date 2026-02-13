"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useAdaptiveColors } from "@/hooks/useAdaptiveVibe";

const Navbar = () => {
  const themeColors = useAdaptiveColors();

  return (
    <motion.nav
      className="fixed top-0 left-0 w-full bg-white/95 backdrop-blur-md border-b border-stone-200/50 shadow-sm z-50"
      style={{
        borderBottomColor: `${themeColors.primary}20`,
      }}
    >
      <div className="container mx-auto flex justify-between items-center py-4 px-6">
        <Link href="#" className="text-lg font-bold text-stone-900">
          Catering Cocktail
        </Link>
        <ul className="flex items-center space-x-8">
          <li>
            <Link href="#" className="hover:text-accent-1 transition-colors">
              Experiencias
            </Link>
          </li>
          <li>
            <Link href="#" className="hover:text-accent-1 transition-colors">
              Estaciones
            </Link>
          </li>
          <li>
            <Link href="#" className="hover:text-accent-1 transition-colors">
              Nosotros
            </Link>
          </li>
        </ul>
        <motion.button
          className="text-white rounded-xl py-2 px-4 transition-all"
          style={{
            background: `linear-gradient(135deg, ${themeColors.primary} 0%, ${themeColors.secondary} 100%)`,
          }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
        >
          Cotizar Evento
        </motion.button>
      </div>
    </motion.nav>
  );
};

export default Navbar;
