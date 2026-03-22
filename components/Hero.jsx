"use client";
import React from 'react'
import Link from 'next/link'
import Image from 'next/image'
import Typewriter from 'typewriter-effect';
import { FaGithub, FaLinkedin, FaFacebook } from 'react-icons/fa';

export default function Hero() {
  return (
    // 1. أضفنا id="home" للربط مع الـ Navbar
    // 2. استخدمنا bg-background (المتغير اللي عرفناه في CSS)
    <section id="home" className="min-h-screen flex flex-col md:flex-row items-center justify-between px-10 gap-10 bg-background text-foreground transition-colors duration-300">
  
      <div className="flex-1 text-left">
        <h3 className="text-xl text-blue-500 font-mono mb-2">Hello, I&apos;m</h3>
        
        {/* النص هنا سيتغير لونه أوتوماتيكياً بفضل الـ text-foreground */}
        <h1 className="text-5xl md:text-7xl font-bold mb-4">Ahmed Afify</h1>
        
        <h2 className="text-2xl md:text-3xl text-gray-500 dark:text-gray-400 font-medium mt-4 flex gap-2 justify-center md:justify-start">
            <span>I am a</span>
             <span className="text-blue-500 font-bold border-r-2 border-blue-500 pr-1">
             <Typewriter
              options={{
                strings: [
                  'Frontend Developer',
                  'React & Next.js Specialist',
                ],
                autoStart: true,
                loop: true,
                deleteSpeed: 50,
                delay: 80,
              }}
             />
             </span>
        </h2>    

        <p className="text-gray-600 dark:text-gray-400 max-w-md mb-8">
         Specializing in building high-performance, scalable web applications with React & Next.js. 
         Senior Computer Science student at Sohag University &apos;26, with a strong commitment to performance optimization and modern web standards.
        </p>

        <div className="flex gap-6 mb-8">
          <a href="https://github.com/AHMED-AFIFY8" target="_blank" className="text-gray-500 dark:text-gray-400 hover:text-blue-500 transition-colors text-2xl">
            <FaGithub />
          </a>
          <a href="https://www.linkedin.com/in/ahmed-afify-ahmed-cs" target="_blank" className="text-gray-500 dark:text-gray-400 hover:text-blue-500 transition-colors text-2xl">
            <FaLinkedin />
          </a>
          <a href="https://www.facebook.com/ahmed.afify.ahmed.2025" target="_blank" className="text-gray-500 dark:text-gray-400 hover:text-blue-500 transition-colors text-2xl">
            <FaFacebook />
          </a>
        </div>
        
        <div className="flex gap-4">
          <Link href="#contact" className="bg-blue-600 text-white px-8 py-3 rounded-full hover:bg-blue-700 transition shadow-lg shadow-blue-500/20">
            Hire Me →
          </Link>
          {/* زر الـ CV: يتغير شكله تماماً في الدارك مود ليبرز أكثر */}
          <Link href="/cv.pdf" className="border border-gray-300 dark:border-gray-700 px-8 py-3 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition">
            Download CV
          </Link>
        </div>
      </div>

      <div className="flex-1 flex justify-center relative">
        <div className="relative group">
          {/* تأثير توهج خلف الصورة يظهر في الدارك مود فقط */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-cyan-600 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          
          <Image 
            src="/me.JPG" 
            alt="Ahmed" 
            width={400} 
            height={400} 
            className="relative rounded-2xl border-2 border-white dark:border-slate-800 shadow-2xl"
          />
        </div>
      </div>

    </section>
  )
}