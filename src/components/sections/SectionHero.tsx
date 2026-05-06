import { motion, useScroll, useTransform } from 'motion/react';
import { useRef } from 'react';
import { useLanguage } from '../../context/LanguageContext';

export default function SectionHero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  
  const { t } = useLanguage();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section ref={ref} className="relative min-h-screen md:h-screen w-full overflow-hidden bg-[#000] flex items-center justify-center border-b border-white/10 py-20 md:py-0">
      {/* Pure CSS Background - Minimalist B&W */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y, opacity }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,#1a1a1a_0%,#000000_80%)] opacity-50 z-10" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30" />
      </motion.div>

      {/* Content */}
      <div className="relative z-20 w-full max-w-6xl mx-auto px-6 flex flex-col items-center justify-center text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
          className="flex items-center justify-center gap-3 mb-6 md:mb-8 border border-white/20 rounded-full px-4 md:px-6 py-2 bg-white/5 backdrop-blur-sm mx-auto"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-white shrink-0"></span>
          <span className="text-white text-[10px] md:text-xs uppercase tracking-[0.2em] font-medium leading-none">
            {t("Exclusively made for Faisal Roofing Solution", "खास तौर पर फैसल रूफिंग सॉल्यूशन के लिए")}
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.2, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="font-display text-4xl md:text-7xl lg:text-[100px] font-bold leading-[1.1] md:leading-[1] tracking-tight text-white mb-6 md:mb-8 transition-all"
        >
          {t("REAL STORIES", "सच्ची कहानियाँ")} <br/>
          <span className="text-white/50 italic font-serif font-light">{t("OF HARD WORK", "मेहनत और लगन की")}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
          className="text-white/60 text-lg md:text-2xl font-light max-w-3xl mb-12 leading-relaxed"
        >
          {t(
            "We sit down with people who actually build our cities. Honest conversations with leaders in construction, business, and technology about what it takes to succeed.",
            "हम उन लोगों से बात करते हैं जो असल में शहर बनाते हैं। हमने बड़े बिजनेस और तकनीक के लीडर्स से उनके संघर्ष और कामयाबी की सच्ची कहानियाँ सुनी हैं।"
          )}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          className="flex flex-col sm:flex-row gap-6 items-center"
        >
          <button onClick={() => handleScroll('core-idea')} className="group relative px-10 py-4 bg-white text-black font-bold tracking-widest uppercase text-xs transition-colors hover:bg-gray-200">
            {t("Read The Vision", "हमारी सोच जानें")}
          </button>
          
          <button onClick={() => handleScroll('roundtable')} className="group flex items-center gap-4 text-white text-xs uppercase tracking-widest font-bold border border-white/30 px-10 py-4 transition-colors hover:bg-white hover:text-black">
            {t("Meet The Speakers", "मेहमानों से मिलें")}
          </button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-20"
      >
        <div className="w-[1px] h-16 bg-white/10 relative overflow-hidden">
          <motion.div 
            animate={{ top: ['-100%', '100%'] }}
            transition={{ ease: "linear", duration: 1.5, repeat: Infinity }}
            className="absolute left-0 w-full h-1/2 bg-white"
          />
        </div>
      </motion.div>
    </section>
  );
}
