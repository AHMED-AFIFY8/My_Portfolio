"use client";
import React from 'react';
import Image from 'next/image';
import { motion } from "framer-motion"; 
import { FaGithub, FaExternalLinkAlt, FaHtml5, FaCss3Alt, FaBootstrap, FaFontAwesome } from "react-icons/fa";
import { MdAnimation } from "react-icons/md";
import { SiJavascript, SiReact, SiReactquery, SiTailwindcss, SiAxios } from "react-icons/si";
import { TbNumbers } from "react-icons/tb";

export default function Projects() {
  const projects = [
    {
      title: "AI.Tech - Artificial Intelligence",
      image: "/AI_Tech.png", // ضع مسار صورتك هنا
      description: "A modern, high-performance landing page for an AI agency. Focused on smooth user experience with advanced scroll animations and a fully responsive grid system.",
      tech: [
        { name: "HTML5", icon: <FaHtml5 />, color: "text-orange-600" },
        { name: "CSS3", icon: <FaCss3Alt />, color: "text-blue-600" },
        { name: "Bootstrap 5", icon: <FaBootstrap />, color: "text-purple-600" },
        { name: "FontAwesome", icon: <FaFontAwesome />, color: "text-blue-400" },
        { name: "AOS Library", icon: <MdAnimation />, color: "text-emerald-500" },
      ],
      github: "https://github.com/AHMED-AFIFY8/AI.Tech", 
      demo: "https://ahmed-afify8.github.io/AI.Tech/", 
    },
    {
      title: "TECHIE - Digital Agency Landing Page",
      image: "/TECHIE.png", // ضع مسار صورتك هنا
      description: "A professional, high-performance landing page for digital agencies. Built with Bootstrap 5, it features dynamic scroll animations using AOS and interactive data visualization.",
      tech: [
        { name: "HTML5", icon: <FaHtml5 />, color: "text-orange-600" },
        { name: "CSS3", icon: <FaCss3Alt />, color: "text-blue-600" },
        { name: "Bootstrap 5", icon: <FaBootstrap />, color: "text-purple-600" },
        { name: "AOS Library", icon: <MdAnimation />, color: "text-emerald-500" },
        { name: "PureCounter", icon: <TbNumbers />, color: "text-pink-500" },
        { name: "JavaScript", icon: <SiJavascript />, color: "text-yellow-400" }
      ],
      github: "https://github.com/AHMED-AFIFY8/TECHIE_PROJECT", 
      demo: "https://ahmed-afify8.github.io/TECHIE_PROJECT/", 
    },
    {
      title: "MiniStore - E-commerce UI",
      image: "/MiniStore.png", // ضع مسار صورتك هنا
      description: "A modern E-commerce landing page named MiniStore, specifically designed for tech gadgets and smartwatches. It features a clean, minimalist UI built with Bootstrap 5.",
      tech: [
        { name: "HTML5", icon: <FaHtml5 />, color: "text-orange-600" },
        { name: "CSS3", icon: <FaCss3Alt />, color: "text-blue-600" },
        { name: "Bootstrap 5", icon: <FaBootstrap />, color: "text-purple-600" },
        { name: "FontAwesome", icon: <FaFontAwesome />, color: "text-blue-400" },
        { name: "JavaScript", icon: <SiJavascript />, color: "text-yellow-400" },
      ],
      github: "https://github.com/AHMED-AFIFY8/MiniStore", 
      demo: "https://ahmed-afify8.github.io/MiniStore/", 
    },
    {
      title: "FreshCart - Full E-commerce Platform",
      image: "/freshcart-.svg", // ضع مسار صورتك هنا
      description: "A fully functional E-commerce platform built with React.js. It features dynamic product fetching via APIs, advanced Category Filtering, and a real-time Shopping Cart system.",
      tech: [
        { name: "React.js", icon: <SiReact />, color: "text-cyan-400" },
        { name: "React Query", icon: <SiReactquery />, color: "text-red-500" },
        { name: "Context API", icon: <SiJavascript />, color: "text-yellow-400" },
        { name: "Axios", icon: <SiAxios />, color: "text-indigo-500" },
        { name: "Tailwind CSS", icon: <SiTailwindcss />, color: "text-cyan-500" }
      ],
      github: "https://github.com/AHMED-AFIFY8/FreshCart", 
      demo: "https://fresh-cart-inky-iota.vercel.app/", 
    },
  ];

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.15, duration: 0.5, ease: "easeOut" }
    })
  };

  return (
    <section id="projects" className="py-24 px-6 md:px-10 bg-background transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 flex justify-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold border-l-8 border-blue-600 pl-6 py-2 inline-block leading-none uppercase tracking-tight">
            Featured <span className="text-blue-600 dark:text-blue-400">Projects</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              custom={index}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={cardVariants}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-2xl bg-white dark:bg-slate-900/40 border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 hover:shadow-2xl transition-all duration-300 flex flex-col min-h-[400px]"
            >
              {/* صورة الخلفية الجديدة */}
          <div className="absolute inset-0 z-0 transition-all duration-700">
                <Image 
                  src={project.image} 
                  alt={project.title} 
                  fill // ده البديل الذكي لـ width و height في حالة الخلفيات
                  sizes="(max-width: 768px) 100vw, 50vw" // بيساعد Next.js يحمل الحجم المناسب
                  className="object-contain object-top opacity-30 scale-90 transition-transform duration-700 ease-out 
                                  group-hover:scale-100 group-hover:opacity-40"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-slate-900/10 dark:from-slate-950 dark:via-slate-900/40 dark:to-transparent"></div>
          </div>

              <div className="p-8 flex flex-col h-full z-10 relative">
                <h3 className="text-2xl font-bold mb-3 group-hover:text-blue-600 transition-colors">
                  {project.title}
                </h3>
                
                <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed flex-grow text-sm md:text-base">
                  {project.description}
                </p>
                
                <div className="mt-auto">
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((t, i) => (
                      <span 
                        key={i} 
                        className="flex items-center gap-1.5 px-3 py-1 text-[11px] font-bold uppercase tracking-wider rounded border border-slate-200 dark:border-slate-700/50 bg-slate-50/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 shadow-sm transition-transform hover:scale-105 backdrop-blur-sm"
                      >
                        <span className={`text-sm ${t.color}`}>
                          {t.icon}
                        </span>
                        {t.name}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-6">
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-black hover:text-blue-600 transition-colors"
                    >
                      <FaGithub className="text-xl" /> CODE
                    </a>
                    <a 
                      href={project.demo} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm font-black hover:text-blue-600 transition-colors"
                    >
                      <FaExternalLinkAlt className="text-lg" /> LIVE DEMO
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="absolute bottom-0 left-0 h-1 bg-blue-600 transition-all duration-500 w-0 group-hover:w-full z-20"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}