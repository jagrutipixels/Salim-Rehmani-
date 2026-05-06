import { motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';

export default function SectionCoreIdea() {
  const { t } = useLanguage();
  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.3 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
  };

  return (
    <section className="relative py-32 bg-[#000000] w-full text-white flex flex-col items-center overflow-hidden border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6 w-full z-10 relative">
        <div className="flex flex-col md:flex-row gap-16 md:gap-24 mb-24">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="md:w-1/2 flex flex-col justify-center"
          >
             <h2 className="font-display text-3xl md:text-7xl font-bold leading-[1.1] mb-8">
               {t("MORE THAN", "सिर्फ एक")} <br/>
               <span className="text-white/40 italic font-serif">{t("JUST A MAGAZINE", "मैगजीन नहीं")}</span>
             </h2>
             <div className="w-full max-w-[100px] h-[1px] bg-white mb-8" />
             <p className="text-white/60 text-xl font-light leading-relaxed mb-6">
               {t(
                 "We are documenting history. The people who make our infrastructure work finally have a real platform to share their genuine knowledge and experiences.",
                 "हम यहाँ आज का इतिहास लिख रहे हैं। जो लोग हमारे देश की इमारतें और सड़कें बनाते हैं, उन्हें अपनी असली बातें बताने के लिए एक मंच मिला है।"
               )}
             </p>
             <p className="text-white/60 text-xl font-light leading-relaxed">
               {t(
                 "From small business owners to giant corporate leaders, we're building a space where we all can learn from those who actually do the hard work. No jargon, just truth.",
                 "छोटे दुकानदारों से लेकर बड़े कंपनी मालिकों तक, हम एक ऐसी जगह बना रहे हैं जहाँ हम सब उन लोगों से सीख सकें जो ज़मीन पर मेहनत करते हैं। कोई दिखावा नहीं, बस सच्चाई।"
               )}
             </p>
          </motion.div>

          <motion.div 
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "-100px" }}
            className="md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            {[
              { 
                title: t("Real Talk", "सीधी बात"), 
                desc: t("Honest conversations, no fluff.", "साफ और सच्ची बातें।"), 
                number: "01" 
              },
              { 
                title: t("Leadership", "बड़े लीडर्स"), 
                desc: t("Insights from the top.", "अनुभवी लोगों के विचार।"), 
                number: "02" 
              },
              { 
                title: t("Connection", "संपर्क"), 
                desc: t("Bringing the industry together.", "साथ मिलकर जुड़ें।"), 
                number: "03" 
              },
              { 
                title: t("Trust", "विश्वास"), 
                desc: t("Built on years of hard work.", "बरसों की मेहनत का फल।"), 
                number: "04" 
              },
            ].map((card, i) => (
              <motion.div 
                key={i}
                variants={item}
                className="group relative border border-white/20 bg-[#0a0a0a] min-h-[200px] p-8 flex flex-col justify-between hover:bg-white hover:text-black transition-colors duration-500"
              >
                <div className="font-display text-5xl font-light text-white/20 group-hover:text-black/10 transition-colors">{card.number}</div>
                <div>
                  <div className="text-sm font-bold tracking-[0.2em] uppercase mb-2">
                    {card.title}
                  </div>
                  <div className="text-sm text-white/50 group-hover:text-black/60 font-light">
                    {card.desc}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
