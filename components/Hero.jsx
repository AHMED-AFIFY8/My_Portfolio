"use client";
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Typewriter from 'typewriter-effect';
import { FaGithub, FaLinkedin, FaFacebook } from 'react-icons/fa';
import { motion } from "framer-motion";

export default function Hero() {
  // 1. إعدادات تتابع الظهور للنص (Stagger)
  const textContainerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 }
    }
  };

  // 2. إعدادات ظهور عناصر النص (Fade-in + Slide-up)
  const textItemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0, 
      transition: { duration: 0.6, ease: "easeOut" } 
    }
  };

  return (
    <section id="home" className="min-h-screen flex flex-col md:flex-row items-center justify-between px-10 gap-16 bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-500 overflow-hidden relative">
      
      {/* ديكورات خلفية خفيفة جداً للموقع ككل */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-blue-600/5 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-cyan-600/5 rounded-full blur-[150px] pointer-events-none"></div>

      {/* الجزء الأيسر: محتوى النص */}
      <motion.div 
        variants={textContainerVariants}
        initial="hidden"
        animate="visible"
        className="flex-1 text-left relative z-20 space-y-4"
      >
        <motion.h3 variants={textItemVariants} className="text-lg md:text-xl text-blue-600 dark:text-blue-400 font-mono tracking-widest">
          Hello, I&apos;m
        </motion.h3>
        
        <motion.h1 variants={textItemVariants} className="text-5xl md:text-7xl font-extrabold mb-5 tracking-tighter leading-none">
          Ahmed Afify
        </motion.h1>
        
        <motion.h2 variants={textItemVariants} className="text-2xl md:text-3xl text-slate-500 dark:text-slate-400 font-medium flex gap-2 items-center justify-center md:justify-start pt-1">
            <span>I am a</span>
             <span className="text-blue-600 dark:text-blue-500 font-bold border-r-2 border-blue-600 dark:border-blue-500 pr-3">
             <Typewriter
              options={{
                strings: ['Frontend Developer', 'React & Next.js Specialist'],
                autoStart: true,
                loop: true,
                deleteSpeed: 50,
                delay: 70,
              }}
             />
             </span>
        </motion.h2>    

        <motion.p variants={textItemVariants} className="text-slate-600 dark:text-slate-400 max-w-lg mb-10 pt-4 leading-relaxed text-base md:text-lg font-medium">
          Specializing in building high-performance, scalable web applications with React & Next.js. 
          Senior CS student at Sohag University &apos;26, focused on modern web standards.
        </motion.p>

        {/* أيقونات السوشيال ميديا */}
        <motion.div variants={textItemVariants} className="flex gap-6 mb-12">
          {[
            { id: 1, icon: <FaGithub />, link: 'https://github.com/AHMED-AFIFY8', color: 'hover:text-black dark:hover:text-white' },
            { id: 2, icon: <FaLinkedin />, link: 'https://www.linkedin.com/in/ahmed-afify-ahmed-cs', color: 'hover:text-blue-600' },
            { id: 3, icon: <FaFacebook />, link: 'https://www.facebook.com/ahmed.afify.ahmed.2025', color: 'hover:text-blue-700' },
          ].map((social) => (
            <motion.a 
              key={social.id}
              href={social.link} 
              target="_blank" 
              whileHover={{ y: -8, scale: 1.1 }}
              className={`text-slate-400 dark:text-slate-500 text-3xl transition-all duration-300 ${social.color}`}
            >
              {social.icon}
            </motion.a>
          ))}
        </motion.div>
        
        {/* أزرار الأكشن */}
        <motion.div variants={textItemVariants} className="flex flex-col md:flex-row items-center md:items-start justify-center md:justify-start gap-4 w-full mt-8">
          <a href="#contact" className="group flex items-center justify-center gap-3 bg-blue-600 text-white rounded-full py-3 px-6 md:px-8 hover:bg-blue-700 transition-all shadow-xl shadow-blue-500/20 text-xs sm:text-sm md:text-base font-bold uppercase tracking-widest w-full md:w-max text-center">
            Hire Me <span className="transition-transform group-hover:translate-x-2">→</span>
          </a>
          <Link href="/Afify_CV.pdf" download="Afify_CV.pdf" 
                className="group flex items-center justify-center gap-3 border-2 border-slate-200 dark:border-slate-800 px-6 md:px-8 py-3 rounded-full hover:border-blue-600 dark:hover:border-blue-500 hover:text-blue-600 dark:hover:text-blue-500 transition-all text-sm md:text-base font-bold uppercase tracking-widest w-full md:w-max text-center">
            Download CV
          </Link>
        </motion.div>
      </motion.div>

      {/* الجزء الأيمن: الصورة والضوء المتفجر */}
      <motion.div 
        initial={{ opacity: 0, x: 60, scale: 0.9 }}
        animate={{ opacity: 1, x: 0, scale: 1 }}
        transition={{ duration: 1.2, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex-1 flex justify-center relative items-center z-10"
      >
        <motion.div 
          animate={{ y: [0, -20, 0] }} 
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="relative flex justify-center items-center group w-full max-w-[480px]"
        >
              {/* 1. الضوء الأساسي: قوي وواضح (بنسبة 35% ليعطي هيبة فورية) */}
               <div className="absolute w-[90%] h-[90%] bg-blue-600/25 blur-[120px] rounded-full transition-all duration-1000 
                group-hover:bg-blue-600/35 group-hover:blur-[140px] pointer-events-none"></div>

              {/* 2. ضوء مركز (Core): قللنا الشدة بتاعته عشان ميغطيش على حدود جسمك */}
              <div className="absolute w-[50%] h-[50%] bg-cyan-500/15 blur-[60px] rounded-full transition-all duration-1000 
                               group-hover:bg-cyan-400/25 pointer-events-none"></div>

          <Image 
            src="/ahmed.png" 
            alt="Ahmed Afify" 
            width={480} 
            height={480} 
            priority
            className="relative z-20 w-full h-auto object-contain transition-all duration-700 
                        drop-shadow-[0_10px_30px_rgba(0,0,0,0.3)] 
                        group-hover:drop-shadow-[0_20px_50px_rgba(59,130,246,0.2)]
                        group-hover:scale-[1.02]"
          />
          
          {/* 3. ضوء جانبي أبيض خفيف يظهر مع الهافر (Studio Rim Light) */}
          <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-[80px] pointer-events-none 
                          opacity-0 group-hover:opacity-100 transition-opacity duration-1000"></div>
        </motion.div>
      </motion.div>

    </section>
  )
}