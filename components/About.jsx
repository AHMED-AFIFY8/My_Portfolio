"use client";
import React from 'react';
import { FaHtml5, FaCss3Alt, FaJsSquare, FaReact, FaGithub, FaCode,FaGitAlt } from "react-icons/fa";
import { SiTailwindcss, SiNextdotjs, SiTypescript} from "react-icons/si";

export default function About() {
  const skills = [
    { name: "HTML5", icon: <FaHtml5 className="text-orange-600" /> },
    { name: "CSS3", icon: <FaCss3Alt className="text-blue-600" /> },
    { name: "JavaScript", icon: <FaJsSquare className="text-yellow-400" /> },
    { name: "TypeScript", icon: <SiTypescript className="text-blue-500" /> }, // الإضافة الجديدة
    { name: "React.js", icon: <FaReact className="text-cyan-400" /> },
    { name: "Next.js 15", icon: <SiNextdotjs className="text-black dark:text-white" /> },
    { name: "Tailwind CSS", icon: <SiTailwindcss className="text-cyan-500" /> },
    { name: "Flowbite", icon: <FaCode className="text-blue-500" /> },
    { name: "GitHub", icon: <FaGithub className="text-gray-800 dark:text-white" /> },
    { name: "Git", icon: <FaGitAlt className="text-orange-700" /> },
  ];

  return (
    <section id="about" className="py-20 px-10 bg-background text-foreground transition-colors duration-300">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-20 text-center underline decoration-blue-500 underline-offset-10">
          About <span className="text-blue-600 dark:text-blue-400">Me</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          <div className="space-y-6 text-lg text-gray-600 dark:text-gray-400 leading-relaxed">
           <p>
                I am a <span className="text-foreground font-bold ">Senior Computer Science student</span> at Sohag University (Class of 2026), specializing in **Frontend Development**. I focus on building responsive, high-performance web interfaces and interactive user experiences using <span className="text-blue-600 dark:text-blue-400 font-medium italic">React.js, Next.js, and Tailwind CSS</span>.
          </p>
  
            <p>
                 I am committed to writing <span className="text-foreground font-semibold ">Clean, maintainable code</span> and implementing modern frontend workflows. My goal is to deliver seamless digital experiences by optimizing web performance and ensuring <span className="italic">pixel-perfect UI implementation</span> across all devices.
             </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-6">Technical Skills</h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <div 
                  key={index}
                  className="flex items-center gap-2 px-4 py-2 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 font-medium hover:border-blue-500 dark:hover:border-blue-400 transition-all"
                >
                  <span className="text-xl">{skill.icon}</span>
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}