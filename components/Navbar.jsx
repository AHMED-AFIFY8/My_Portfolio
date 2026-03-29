"use client";

import Link from "next/link";
import { FaHome, FaUser, FaProjectDiagram, FaEnvelope, FaSun, FaMoon, FaCode } from "react-icons/fa";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";
import Image from 'next/image';
import { motion } from "framer-motion";

export default function Navbar() {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const navLinks = [
    { name: "Home", href: "#home", icon: <FaHome /> },
    { name: "About", href: "#about", icon: <FaUser /> },
    { name: "Skills", href: "#Technical_Skills", icon: <FaCode /> },
    { name: "Projects", href: "#projects", icon: <FaProjectDiagram /> },
    { name: "Contact", href: "#contact", icon: <FaEnvelope /> },
  ];

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
      const scrollPosition = window.scrollY + 150; // بيدي "أوفست" بسيط عشان يلقط السكشن قبل ما يوصل للتوب بمسافة مريحة

      // لو اليوزر وصل للأخر خالص (مهم للكونتاكت)
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 100) {
        setActiveSection("contact");
        return;
      }

      // تحديد السكشن النشط بناءً على موقعه من التوب
      navLinks.forEach((link) => {
        const section = document.querySelector(link.href);
        if (section) {
          const sectionTop = section.offsetTop;
          const sectionHeight = section.offsetHeight;

          if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
            setActiveSection(link.href.replace("#", ""));
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className="w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-700 sticky top-0 z-[100] transition-all duration-300">
      <div className="flex justify-between items-center max-w-7xl px-5 mx-auto h-20">
        
        {/* Logo */}
        <Link href="#home">
          <div className="hover:scale-110 transition-transform duration-300 cursor-pointer flex items-center">
            <Image src="/My_Logo.png" alt="Logo" width={60} height={60} className="object-contain" priority />
          </div>
        </Link>

        {/* Links */}
        <div className="flex gap-4 sm:gap-8 items-center">
          {navLinks.map((link) => {
            const sectionId = link.href.replace("#", "");
            const isActive = activeSection === sectionId;
            
            return (
              <Link 
                key={link.name} 
                href={link.href} 
                className={`relative flex flex-col items-center py-1 transition-colors duration-300 ${
                  isActive ? "text-blue-600 dark:text-blue-400" : "text-slate-600 dark:text-slate-300 hover:text-blue-500"
                }`}
              >
                <div className="flex items-center gap-2 font-bold text-sm">
                  {link.icon} 
                  <span className="hidden md:inline">{link.name}</span>
                </div>

                {/* الخط الأزرق: قصير (w-4) وممركز وقريب جداً */}
                {isActive && (
                  <motion.div 
                    layoutId="activeTab"
                    className="absolute -bottom-1 w-4 h-[3px] bg-blue-600 dark:bg-blue-400 rounded-full shadow-[0_0_8px_rgba(37,99,235,0.6)]"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}

          <div className="h-6 w-[1px] bg-slate-300 dark:bg-slate-700 mx-1 hidden sm:block"></div>

          {mounted && (
            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 transition-all duration-300 hover:ring-2 hover:ring-blue-400 active:scale-90 flex items-center justify-center"
            >
              {theme === "dark" ? <FaMoon size={18} className="text-yellow-400" /> : <FaSun size={18} className="text-orange-500" />}
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}