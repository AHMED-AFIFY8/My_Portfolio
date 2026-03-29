"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowUp } from "react-icons/fa";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 400) setIsVisible(true);
      else setIsVisible(false);
    };
    window.addEventListener("scroll", toggleVisibility);
    return () => window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.5, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: 30 }}
          whileHover={{ y: -8, scale: 1.1, boxShadow: "0px 20px 40px rgba(59, 130, 246, 0.4)" }}
          whileTap={{ scale: 0.9 }}
          onClick={scrollToTop}
          className="fixed bottom-10 right-10 z-[999] p-4 rounded-full bg-blue-600 text-white shadow-2xl group transition-all duration-300"
        >
          <div className="absolute inset-0 rounded-full bg-blue-400 blur-xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 pointer-events-none"></div>
          <FaArrowUp className="text-xl relative z-10 transition-transform group-hover:translate-y-[-3px]" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}