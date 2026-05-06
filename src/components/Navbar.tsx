import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useLanguage } from '../context/LanguageContext';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const { language, toggleLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <>
      <motion.nav 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.5 }}
        className="absolute top-0 left-0 w-full h-20 flex items-center justify-between px-6 md:px-12 z-50 border-b border-white/5 bg-[#000]/20 backdrop-blur-sm"
      >
        <div className="flex items-center gap-3">
          <img 
            src="https://faisalroofing.com/assets/img/logos/logo.png" 
            alt={t("Faisal Roofing Solution Logo", "फैसल रूफिंग सॉल्यूशन लोगो")} 
            className="h-10 md:h-12 object-contain bg-white px-3 py-1 rounded"
          />
        </div>
        
        <div className="hidden lg:flex gap-8 text-[10px] uppercase tracking-[0.2em] text-white/60">
          <button onClick={() => handleScroll('core-idea')} className="text-white hover:text-white transition-colors">
            {t("The Vision", "हमारी सोच")}
          </button>
          <button onClick={() => handleScroll('roundtable')} className="hover:text-white transition-colors">
            {t("Speakers", "मेहमान")}
          </button>
          <button onClick={() => handleScroll('season1')} className="hover:text-white transition-colors">
            {t("Chapters", "कहानियाँ")}
          </button>
          <button onClick={() => handleScroll('impact')} className="hover:text-white transition-colors">
            {t("Results", "असर")}
          </button>
        </div>
        
        <div className="flex gap-4 items-center">
          <button 
            onClick={toggleLanguage}
            className="text-[10px] md:text-xs uppercase tracking-[0.1em] font-medium border border-white/20 px-3 py-1 hover:bg-white hover:text-black transition-colors rounded text-white"
          >
            {language === 'en' ? 'हिन्दी' : 'English'}
          </button>
          
          <button 
            onClick={() => handleScroll('contact')}
            className="hidden md:block text-[10px] uppercase tracking-[0.2em] font-medium border border-white/20 px-6 py-2 hover:bg-white hover:text-black transition-colors text-white"
          >
            {t("Contact Founder", "संस्थापक से संपर्क करें")}
          </button>

          <button 
            onClick={() => setIsOpen(true)}
            className="lg:hidden text-white"
            aria-label="Open Menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'tween', duration: 0.3 }}
            className="fixed inset-0 z-[60] bg-black text-white flex flex-col pt-20 px-6 pb-6 overflow-y-auto lg:hidden"
          >
            <button 
              onClick={() => setIsOpen(false)}
              className="absolute top-6 right-6 text-white"
              aria-label="Close Menu"
            >
              <X className="w-8 h-8" />
            </button>

            <div className="flex flex-col gap-8 text-xl font-display font-medium tracking-wide mt-12">
              <button onClick={() => handleScroll('core-idea')} className="text-left w-full border-b border-white/10 pb-4">
                {t("The Vision", "हमारी सोच")}
              </button>
              <button onClick={() => handleScroll('roundtable')} className="text-left w-full border-b border-white/10 pb-4">
                {t("Speakers", "मेहमान")}
              </button>
              <button onClick={() => handleScroll('season1')} className="text-left w-full border-b border-white/10 pb-4">
                {t("Chapters", "कहानियाँ")}
              </button>
              <button onClick={() => handleScroll('impact')} className="text-left w-full border-b border-white/10 pb-4">
                {t("Results", "असर")}
              </button>
              <button onClick={() => handleScroll('contact')} className="text-left w-full border-b border-white/10 pb-4">
                {t("Contact Founder", "संस्थापक से संपर्क करें")}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
