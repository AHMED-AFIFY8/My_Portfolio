"use client";
import { motion } from "framer-motion"; // إضافة المكتبة
import { FaGithub, FaLinkedin, FaFacebook, FaWhatsapp, } from "react-icons/fa";
import Image from 'next/image';
import Link from "next/link";

export default function Footer() {
  // إعدادات الحركة (Variants)
  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12 transition-colors duration-300">
      <motion.div 
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={staggerContainer}
        className="max-w-6xl mx-auto px-6 flex flex-col items-center"
      >
        
        {/* اللوجو أو الاسم بشكل مميز */}
        <motion.div variants={fadeInUp} className="mb-8 text-center">
          <Link href="#home" className="block group">
            <Image 
              src="/My_Logo.png" 
              alt="Ahmed Afify Logo"
              width={180} 
              height={100}  
              className="h-15 w-auto mx-auto object-contain transition-transform group-hover:scale-105" 
            />
            </Link>
          <p className="text-slate-500 text-xs font-bold uppercase tracking-[0.2em] mt-1">
            Frontend Developer | React.js | Next.js
          </p>
        </motion.div>

        {/* روابط سريعة */}
        <motion.nav variants={fadeInUp} className="flex flex-wrap justify-center gap-8 mb-8 text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-widest">
          <Link href="#home" className="hover:text-blue-600 transition-colors">Home</Link>
          <Link href="#about" className="hover:text-blue-600 transition-colors">About</Link>
          <Link href="#projects" className="hover:text-blue-600 transition-colors">Projects</Link>
          <Link href="#contact" className="hover:text-blue-600 transition-colors">Contact</Link>
        </motion.nav>

        {/* أيقونات السوشيال ميديا */}
        <motion.div variants={fadeInUp} className="flex gap-6 mb-8">
          {[
            { icon: <FaGithub />, link: "https://github.com/AHMED-AFIFY8" },
            { icon: <FaLinkedin />, link: "https://www.linkedin.com/in/ahmed-afify-ahmed-cs" },
            { icon: <FaFacebook />, link: "https://www.facebook.com/ahmed.afify.ahmed.2025" },
            { icon: <FaWhatsapp />, link: "https://wa.me/201141168456" },
          ].map((item, index) => (
            <motion.a 
              whileHover={{ y: -5 }} // حركة بسيطة عند الوقوف بالماوس
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xl text-slate-400 hover:text-blue-600 dark:hover:text-white transition-all transform hover:scale-125"
            >
              {item.icon}
            </motion.a>
          ))}
        </motion.div>

        {/* خط فاصل خفيف */}
        <motion.div 
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          transition={{ duration: 0.8 }}
          className="w-full h-px bg-slate-200 dark:bg-slate-800 mb-8"
        ></motion.div>

        {/* حقوق الملكية */}
        <motion.div variants={fadeInUp} className="text-center space-y-2">
          <p className="text-slate-400 text-xs flex items-center justify-center gap-2">
            Built By  
            <span className="text-slate-900 dark:text-white font-bold">Eng / Ahmed Afify Ahmed</span>
          </p>
        </motion.div>

      </motion.div>
    </footer>
  );
}