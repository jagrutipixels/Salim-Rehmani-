import { motion } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';

export default function Navbar() {
  const { language, toggleLanguage, t } = useLanguage();

  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.nav 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1, delay: 0.5 }}
      className="absolute top-0 left-0 w-full h-20 flex items-center justify-between px-6 md:px-12 z-50 border-b border-white/5 bg-[#000]/20 backdrop-blur-sm"
    >
      <div className="flex items-center gap-3">
        <img 
          src="https://faisalroofing.com/assets/img/logos/logo.png" 
          alt="Faisal Roofing Solution Logo" 
          className="h-12 object-contain bg-white px-3 py-1 rounded"
        />
      </div>
      
      <div className="hidden lg:flex gap-8 text-[10px] uppercase tracking-[0.2em] text-white/60">
        <button onClick={() => handleScroll('core-idea')} className="text-white hover:text-white transition-colors">
          {t("The Vision", "हमारा विज़न")}
        </button>
        <button onClick={() => handleScroll('roundtable')} className="hover:text-white transition-colors">
          {t("Speakers", "वक्तागण")}
        </button>
        <button onClick={() => handleScroll('season1')} className="hover:text-white transition-colors">
          {t("Chapters", "अध्याय")}
        </button>
        <button onClick={() => handleScroll('impact')} className="hover:text-white transition-colors">
          {t("Results", "परिणाम")}
        </button>
      </div>
      
      <div className="flex gap-4 items-center">
        <button 
          onClick={toggleLanguage}
          className="text-[10px] uppercase tracking-[0.1em] font-medium border border-white/20 px-3 py-1 hover:bg-white hover:text-black transition-colors rounded"
        >
          {language === 'en' ? 'हिन्दी' : 'English'}
        </button>
        
        <button 
          onClick={() => handleScroll('contact')}
          className="hidden md:block text-[10px] uppercase tracking-[0.2em] font-medium border border-white/20 px-6 py-2 hover:bg-white hover:text-black transition-colors"
        >
          {t("Contact Founder", "संस्थापक से संपर्क करें")}
        </button>
      </div>
    </motion.nav>
  );
}
