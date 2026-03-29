"use client";
import React from 'react';
import { motion } from "framer-motion";

export default function About() {
  // إعدادات ظهور الفقرات بتتابع (Stagger) ليعطي طابع احترافي
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 } 
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20, filter: "blur(4px)" },
    visible: { 
      opacity: 1, 
      y: 0, 
      filter: "blur(0px)",
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section id="about" className="py-24 px-6 md:px-10 bg-background text-foreground transition-colors duration-300 overflow-hidden">
      <div className="max-w-4xl mx-auto">
        
        {/* العنوان: ممركز (Center) ليتناسب مع باقي السكاشن */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 flex justify-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold border-l-8 border-blue-600 pl-6 py-2 inline-block leading-none uppercase tracking-tight">
            About <span className="text-blue-600 dark:text-blue-400">Me</span>
          </h2>
        </motion.div>

        {/* النص مقسم لفقرات مع أنيميشن هادئ */}
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="space-y-8 text-lg md:text-xl text-gray-600 dark:text-gray-400 leading-relaxed text-center"
        >
          
          <motion.p variants={itemVariants}>
            I am a <span className="text-foreground font-bold">Senior Computer Science student</span> at the Faculty of Computers and Artificial Intelligence, 
            <span className="text-foreground font-semibold"> Sohag University</span> (Class of 2026). My academic journey has provided me with a robust foundation in 
            <span className="text-blue-600 dark:text-blue-400 font-medium"> Software Engineering</span> and a deep understanding of core Computer Science principles.
          </motion.p>

          <motion.p variants={itemVariants}>
            While I specialize as a <span className="text-foreground font-bold">Front-End Developer</span>, my expertise is built on a solid programming background. 
            Throughout my studies, I have mastered multiple languages including <span className="text-foreground font-medium">C++, Python, and Java</span>, 
            and gained a strong grasp of <span className="italic">Data Structures, Algorithms, and OOP</span>. This diverse technical background allows me to approach web development with a 
            <span className="text-blue-600 dark:text-blue-400 font-bold"> Problem-Solving mindset</span>, ensuring that the applications I build are not only visually appealing but also technically sound.
          </motion.p>

          <motion.p variants={itemVariants}>
            In my professional focus, I’ve mastered the <span className="text-foreground font-semibold italic">React & Next.js ecosystem</span>, 
            specializing in building high-performance, responsive, and interactive user interfaces. I am committed to writing 
            <span className="text-foreground font-bold"> Clean, Modular, and Scalable Code</span>, with a strong emphasis on **Performance Optimization** and modern web standards. My goal is to combine my solid academic knowledge with the latest front-end technologies to deliver robust and professional digital solutions.
          </motion.p>

          {/* الخاتمة: خط أنيق مع شعار بسيط */}
          <motion.div 
            variants={itemVariants}
            className="pt-8 flex flex-col items-center"
          >
            <div className="h-[2px] w-20 bg-blue-600 mb-4 opacity-50"></div>
            <p className="text-xs md:text-sm uppercase tracking-[0.3em] text-blue-600 dark:text-blue-400 font-black">
              Engineering Quality Experiences
            </p>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}