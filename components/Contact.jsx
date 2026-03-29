"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FaGithub, FaLinkedin, FaEnvelope, FaMapMarkerAlt, FaPaperPlane, FaCheckCircle, FaFacebook, FaWhatsapp } from "react-icons/fa";

export default function ContactSection() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 5000);
  };

  if (!mounted) return null;

  return (
    <section id="contact" className="py-24 px-6 md:px-10 bg-white dark:bg-slate-900 transition-colors duration-300 overflow-hidden">
      
      {/* العنوان الموحد */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="max-w-6xl mx-auto mb-20 flex justify-center"
      >
        <h2 className="text-4xl md:text-5xl font-bold border-l-8 border-blue-600 pl-6 py-2 inline-block leading-none uppercase tracking-tight">
          Contact <span className="text-blue-600 dark:text-blue-400">Me</span>
        </h2>
      </motion.div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* الجانب الأيسر: المعلومات */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-5 space-y-6"
        >
          <div className="grid grid-cols-1 gap-4">
            {/* كارت الإيميل */}
            <motion.div whileHover={{ x: 8 }} className="bg-slate-50 dark:bg-slate-800/40 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-blue-600/50 transition-all group shadow-sm backdrop-blur-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-blue-500 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Official Mail</p>
                  <h4 className="text-slate-900 dark:text-white font-bold text-lg break-all">ahmed.afify@gmail.com</h4>
                </div>
                <FaEnvelope className="text-blue-600/50 group-hover:text-blue-600 transition-colors text-xl" />
              </div>
            </motion.div>

            {/* كارت التليفون */}
            <motion.div whileHover={{ x: 8 }} className="bg-slate-50 dark:bg-slate-800/40 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-emerald-500/50 transition-all group shadow-sm backdrop-blur-sm">
              <div className="flex justify-between items-start">
                <div>
                  <p className="text-emerald-500 text-[10px] font-black uppercase tracking-[0.2em] mb-1">Phone / WhatsApp</p>
                  <h4 className="text-slate-900 dark:text-white font-bold text-lg">+20 1141168456</h4>
                </div>
                <FaWhatsapp className="text-emerald-500/50 group-hover:text-emerald-500 transition-colors text-xl" />
              </div>
            </motion.div>

            {/* كارت الموقع */}
            <motion.div whileHover={{ x: 8 }} className="bg-slate-50 dark:bg-slate-800/40 p-6 rounded-2xl border border-slate-200 dark:border-slate-800 hover:border-red-500/50 transition-all group shadow-sm backdrop-blur-sm">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-red-500/10 rounded-xl text-red-500">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <p className="text-slate-500 text-[10px] font-black uppercase tracking-[0.2em]">Current Base</p>
                  <h4 className="text-slate-900 dark:text-white font-bold text-lg">Sohag, Egypt</h4>
                </div>
              </div>
            </motion.div>
          </div>

          {/* قنوات التواصل الرقمية - تصميم Pills الموحد */}
          <div className="pt-4">
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.2em] mb-4 ml-1">Digital Channels</p>
            <div className="grid grid-cols-2 gap-3">
              {[
                { name: 'GitHub', icon: <FaGithub />, color: 'text-foreground', bg: 'hover:bg-slate-900', link: 'https://github.com/AHMED-AFIFY8' },
                { name: 'LinkedIn', icon: <FaLinkedin />, color: 'text-blue-600', bg: 'hover:bg-blue-600', link: 'https://www.linkedin.com/in/ahmed-afify-ahmed-cs' },
                { name: 'WhatsApp', icon: <FaWhatsapp />, color: 'text-emerald-500', bg: 'hover:bg-emerald-500', link: 'https://wa.me/201141168456' },
                { name: 'Facebook', icon: <FaFacebook />, color: 'text-blue-700', bg: 'hover:bg-blue-700', link: 'https://www.facebook.com/ahmed.afify.ahmed.2025' },
              ].map((social, index) => (
                <motion.a 
                  key={social.name}
                  href={social.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ y: -3, scale: 1.02 }}
                  className={`flex items-center gap-3 px-4 py-3 bg-slate-50 dark:bg-slate-800/40 border border-slate-200 dark:border-slate-800 rounded-xl transition-all duration-300 group ${social.bg} hover:text-white`}
                >
                  <span className={`text-xl transition-colors group-hover:text-white ${social.color}`}>{social.icon}</span>
                  <span className="text-xs font-black uppercase tracking-widest">{social.name}</span>
                </motion.a>
              ))}
            </div>
          </div>
        </motion.div>

        {/* الجانب الأيمن: الفورم */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-7"
        >
          <div className="bg-white dark:bg-slate-800/60 p-8 md:p-10 rounded-3xl border border-slate-200 dark:border-slate-700/50 shadow-2xl backdrop-blur-md relative overflow-hidden">
            {isSubmitted ? (
              <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="py-20 flex flex-col items-center text-center">
                <div className="mb-6 p-4 bg-teal-500/10 rounded-full animate-bounce">
                  <FaCheckCircle className="text-teal-500 text-6xl" />
                </div>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white uppercase">Message Sent!</h3>
                <p className="text-slate-500 mt-2 font-bold italic">I&apos;ll get back to you shortly, Ahmed.</p>
                <button onClick={() => setIsSubmitted(false)} className="mt-8 px-6 py-2 border border-blue-600 text-blue-600 rounded-full font-bold text-sm hover:bg-blue-600 hover:text-white transition-all">Send another message</button>
              </motion.div>
            ) : (
              <>
               <div className="mb-12 flex flex-col items-start gap-4 group">
 
             <div className="flex items-center gap-4">
                <div className="w-[2px] h-8 bg-blue-600/80 rounded-full transition-all duration-500 group-hover:h-12 group-hover:bg-blue-600"></div>
                     <div className="flex flex-col">
                                  <h3 className="text-2xl md:text-3xl font-light text-slate-900 dark:text-white uppercase tracking-[0.4em] leading-none opacity-90">
                                    Connect
                                  </h3>
        </div>
             </div>
</div>

                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2 group">
                      <label className="text-[12px]  text-slate-400 uppercase tracking-[0.2em] ml-1 transition-colors group-focus-within:text-blue-500">Full Name</label>
                      <input required type="text" className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-5 py-4 outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all font-bold text-slate-900 dark:text-white placeholder:font-normal placeholder:text-slate-400" />
                    </div>
                    <div className="space-y-2 group">
                      <label className="text-[12px]  text-slate-400 uppercase tracking-[0.2em] ml-1 transition-colors group-focus-within:text-blue-500">Email Address</label>
                      <input required type="email" className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-5 py-4 outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all font-bold text-slate-900 dark:text-white placeholder:font-normal placeholder:text-slate-400"  />
                    </div>
                  </div>

                  <div className="space-y-2 group">
                    <label className="text-[12px]  text-slate-400 uppercase tracking-[0.2em] ml-1 transition-colors group-focus-within:text-blue-500">Your Message</label>
                    <textarea required rows="4" className="w-full bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl px-5 py-4 outline-none focus:border-blue-600 focus:ring-4 focus:ring-blue-600/10 transition-all font-bold text-slate-900 dark:text-white resize-none placeholder:font-normal placeholder:text-slate-400" placeholder="Tell me about your project or just say hi..."></textarea>
                  </div>

                  <motion.button 
                    whileHover={{ scale: 1.01, translateY: -2 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit" 
                    className="group w-full py-5 bg-blue-600 hover:bg-blue-700 text-white font-black text-lg uppercase tracking-[0.2em] rounded-xl flex items-center justify-center gap-4 transition-all shadow-xl shadow-blue-600/25"
                  >
                    SEND REQUEST
                    <FaPaperPlane className="text-sm transition-transform duration-500 group-hover:translate-x-2 group-hover:-translate-y-2" />
                  </motion.button>
                </form>
              </>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}