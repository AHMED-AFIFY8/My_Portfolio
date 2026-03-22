"use client";

import Link from "next/link";
import { FaHome, FaUser, FaProjectDiagram, FaEnvelope, FaSun, FaMoon } from "react-icons/fa";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

 useEffect(() => {
    setMounted(true);
  }, []);
  return (
    <nav className="bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-700 p-4 sticky top-0 z-50 transition-colors duration-300">
      <div className="flex justify-between items-center max-w-6xl mx-auto">
        
        <Link href="#home">
            <h1 className="font-[family-name:var(--font-logo)] text-4xl 
                 bg-gradient-to-r from-blue-600 to-cyan-500 
                 dark:from-blue-400 dark:to-cyan-300 
                 bg-clip-text text-transparent 
                 hover:scale-110 transition-transform duration-300 
                 cursor-pointer">
                AHMED
           </h1>
</Link>

        <div className="flex gap-8 items-center">
          {/* الروابط تم تعديلها لتبدأ بـ # لتعمل في صفحة واحدة */}
          <Link href="#home" className="flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            <FaHome /> <span className="hidden sm:inline">Home</span>
          </Link>

          <Link href="#about" className="flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            <FaUser /> <span className="hidden sm:inline">About</span>
          </Link>

          <Link href="#projects" className="flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            <FaProjectDiagram /> <span className="hidden sm:inline">Projects</span>
          </Link>

          <Link href="#contact" className="flex items-center gap-2 text-slate-600 dark:text-slate-300 hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
            <FaEnvelope /> <span className="hidden sm:inline">Contact</span>
          </Link>

          {/* خط فاصل صغير */}
          <div className="h-6 w-[1px] bg-slate-300 dark:bg-slate-700 mx-1"></div>

          {/* زر تبديل الثيم */}
          {mounted && (
           <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 transition-all duration-300 hover:ring-2 hover:ring-blue-400 active:scale-90"
               aria-label="Toggle Dark Mode">
  
                {theme === "dark" ? (
                <FaMoon size={18} className="text-yellow-400" />) : (
                <FaSun size={18} className="text-orange-500" /> )}
            </button>
          )}
        </div>

      </div>
    </nav>
  );
}