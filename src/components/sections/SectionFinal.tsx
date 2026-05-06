import { motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';

export default function SectionFinal() {
  const { t } = useLanguage();

  return (
    <section className="min-h-[70vh] py-24 md:py-32 relative flex items-center justify-center bg-[#000000] overflow-hidden border-t border-white/10">
      {/* Background Gradient */}
      <div className="absolute inset-0 z-0 bg-[#000000]" />

      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <motion.div
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           transition={{ duration: 1.5, ease: "easeOut" }}
        >
          <h2 className="font-display text-3xl md:text-5xl lg:text-7xl font-bold leading-tight mb-8 text-white">
            "{t("We build the factories.", "हम फैक्ट्रियां बनाते हैं।")} <br className="hidden md:block" />
            <span className="italic font-serif text-white/70">{t("Let's also define the legacy.", "अपनी यादें और अनुभव भी साझा करें।")}"</span>
          </h2>
          
          <div className="w-16 h-[1px] bg-white mx-auto mb-8" />
          
          <p className="max-w-2xl mx-auto text-white/60 text-xl font-light leading-relaxed">
            {t("This series is designed to preserve real experience to inspire the next wave of builders. This is where the leaders of tomorrow learn from the doers of today.", "ये कहानियाँ असली अनुभवों को बचाने के लिए हैं, ताकि नए काम करने वालों को प्रेरणा मिले। यहाँ कल के लीडर्स आज के अनुभवी लोगों से सीखेंगे।")}
          </p>
        </motion.div>
      </div>
    </section>
  );
}
