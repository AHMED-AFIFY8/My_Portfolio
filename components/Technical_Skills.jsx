"use client";
import { motion } from "framer-motion";
import { FaHtml5, FaJs, FaReact, FaGithub, FaNetworkWired } from "react-icons/fa";
import { SiTailwindcss, SiTypescript, SiNextdotjs, SiRedux } from "react-icons/si";

const skillGroups = [
  {
    category: "Development Core",
    skills: [
      { name: "HTML5 & CSS3", level: 97, icon: <FaHtml5 />, color: "text-orange-500", glow: "bg-orange-500" },
      { name: "JavaScript", level: 93, icon: <FaJs />, color: "text-yellow-400", glow: "bg-yellow-400" },
      { name: "TypeScript", level: 89, icon: <SiTypescript />, color: "text-blue-600", glow: "bg-blue-600" },
    ],
  },
  {
    category: "Modern Frameworks",
    skills: [
      { name: "React.js", level: 97, icon: <FaReact />, color: "text-cyan-400", glow: "bg-cyan-400" },
      { name: "Next.js 15", level: 93, icon: <SiNextdotjs />, color: "dark:text-white text-slate-900", glow: "bg-slate-500" },
      { name: "Tailwind CSS", level: 94, icon: <SiTailwindcss />, color: "text-sky-400", glow: "bg-sky-400" },
    ],
  },
  {
    category: "Professional Tools",
    skills: [
      { name: "Git & GitHub", level: 88, icon: <FaGithub />, color: "dark:text-white text-slate-900", glow: "bg-slate-500" },
      { name: "Redux Toolkit", level: 80, icon: <SiRedux />, color: "text-purple-500", glow: "bg-purple-500" },
      { name: "REST APIs", level: 70, icon: <FaNetworkWired />, color: "text-blue-500", glow: "bg-blue-500" },
    ],
  },
];

export default function Technical_Skills() {
  // 1. أنيميشن الحاوية الكبيرة (تنسيق ظهور الأعمدة)
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1, 
      transition: { staggerChildren: 0.2, delayChildren: 0.1 } 
    }
  };

  // 2. أنيميشن ظهور كل كارت مهارة (Scale + Fade)
  const skillVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } // Custom Cubic Bezier لسلاسة أكتر
    }
  };

  return (
    <section id="Technical_Skills" className="py-24 bg-white dark:bg-slate-950 text-slate-900 dark:text-white transition-colors duration-500 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* العنوان الرئيسي بأنيميشن Slide down ناعم */}
        <motion.div 
          initial={{ opacity: 0, y: -30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-24 flex justify-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold border-l-8 border-blue-600 pl-6 py-2 inline-block leading-none uppercase tracking-tight">
            Technical <span className="text-blue-600">Skills</span>
          </h2>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
        >
          {skillGroups.map((group, gIdx) => (
            <div key={gIdx} className="space-y-10">
              
              {/* عنوان التصنيف بأنيميشن بسيط */}
              <motion.div 
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.2 + (gIdx * 0.1) }}
                className="flex items-center gap-4 ml-2"
              >
                <div className="w-1 h-6 bg-blue-600 rounded-full"></div>
                <h3 className="text-sm font-bold text-slate-500 dark:text-slate-400 uppercase tracking-[0.4em]">
                  {group.category}
                </h3>
              </motion.div>

              <div className="flex flex-col gap-6">
                {group.skills.map((skill, sIdx) => (
                  <motion.div 
                    key={sIdx}
                    variants={skillVariants}
                    whileHover={{ 
                      scale: 1.03, 
                      x: 8,
                      transition: { duration: 0.2 } 
                    }}
                    className="group relative flex flex-col gap-5 p-6 rounded-2xl border border-slate-100 dark:border-slate-800/60 bg-slate-50/30 dark:bg-slate-900/40 hover:bg-white dark:hover:bg-slate-800 transition-all duration-300 shadow-sm hover:shadow-2xl"
                  >
                    {/* Header الكارت */}
                    <div className="flex justify-between items-center relative z-10">
                      <div className="flex items-center gap-5">
                        <span className={`text-4xl transition-transform duration-500 group-hover:rotate-[10deg] ${skill.color}`}>
                          {skill.icon}
                        </span>
                        <span className="text-[13px] font-bold uppercase tracking-widest text-slate-800 dark:text-slate-100">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-xs font-mono font-bold text-blue-600 dark:text-blue-400">
                        {skill.level}%
                      </span>
                    </div>
                    
                    {/* الـ Progress Bar الأنيميشن بتاعه متزامن مع ظهور الكارت */}
                    <div className="relative h-2 w-full bg-slate-200/50 dark:bg-slate-800 rounded-full overflow-hidden z-10">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, delay: 0.5, ease: "circOut" }}
                        className={`absolute top-0 left-0 h-full rounded-full ${skill.glow} shadow-[0_0_15px_rgba(59,130,246,0.4)]`}
                      >
                        {/* وميض متحرك (Shimmer) */}
                        <motion.div 
                          animate={{ x: ["-100%", "250%"] }}
                          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                          className="absolute inset-0 w-1/4 bg-gradient-to-r from-transparent via-white/40 to-transparent"
                        />
                      </motion.div>
                    </div>

                    {/* Glow خلفي خفيف يظهر عند الهوفر فقط بوضوح */}
                    <div className={`absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-[0.08] transition-opacity duration-500 ${skill.glow}`}></div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}