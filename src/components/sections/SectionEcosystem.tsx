import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function SectionEcosystem() {
  const { t } = useLanguage();

  const platforms = [
    t("Long-form Articles", "बड़े लेख"),
    t("Quick Summaries", "छोटे सारांश"),
    t("Social Media Posts", "सोशल मीडिया अपडेट्स"),
    t("Website Articles", "वेबसाइट लेख"),
    t("Book Chapters", "किताब के भाग"),
    t("Case Studies", "सच्चे उदाहरण"),
    t("Whitepapers", "खास रिपोर्ट्स")
  ];

  return (
    <section className="py-32 bg-[#000000] text-white overflow-hidden relative border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center gap-20">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="lg:w-1/3 text-center lg:text-left"
          >
            <h2 className="font-display text-4xl md:text-6xl font-bold mb-6">
              {t("ONE TALK,", "एक बातचीत,")} <br/>
              {t("MANY FORMATS", "कई रूप")}
            </h2>
            <p className="text-white/60 text-xl font-light leading-relaxed mb-8">
              {t("We take one really good interview and turn it into all the content you need. Written in simple English, easily readable.", "हम एक बेहतरीन इंटरव्यू लेते हैं और उसे आपकी ज़रूरत के हर फॉर्मेट में बदल देते हैं। सरल भाषा में लिखा हुआ, जिसे आसानी से समझा जा सके।")}
            </p>
            <div className="w-32 h-[1px] bg-white/20 mx-auto lg:mx-0" />
          </motion.div>

          <div className="lg:w-2/3 w-full relative">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,#111_0%,transparent_70%)] opacity-30" />
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-6 md:gap-12 relative z-10">
              
              {/* Origin */}
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="w-40 h-40 md:w-48 md:h-48 rounded-full border border-white/40 bg-[#0a0a0a] backdrop-blur-md flex flex-col items-center justify-center p-6 text-center select-none shrink-0"
              >
                <div className="text-white font-display text-4xl md:text-5xl mb-2">1</div>
                <div className="text-xs uppercase tracking-widest font-bold">
                  {t("Good", "सफल")}<br/>{t("Interview", "इंटरव्यू")}
                </div>
              </motion.div>

              {/* Connector */}
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="md:hidden flex flex-col items-center text-white my-2"
              >
                <div className="w-[1px] h-10 bg-white/50" />
                <ArrowRight className="w-5 h-5 flex-shrink-0 -mt-2 rotate-90" />
              </motion.div>
              <motion.div
                initial={{ width: 0, opacity: 0 }}
                whileInView={{ width: 64, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.4 }}
                className="hidden md:flex items-center text-white overflow-hidden shrink-0"
              >
                <div className="h-[1px] w-full bg-white" />
                <ArrowRight className="w-5 h-5 flex-shrink-0 -ml-2" />
              </motion.div>

              {/* Distribution */}
              <div className="flex flex-col gap-3 w-full max-w-sm px-4 md:px-0">
                {platforms.map((platform, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.6 + (index * 0.1) }}
                    className="group border border-white/20 bg-[#111] backdrop-blur px-6 py-3 md:py-4 flex flex-row items-center justify-between hover:bg-white transition-colors cursor-default"
                  >
                    <span className="text-xs md:text-sm font-bold tracking-wide text-white group-hover:text-black transition-colors">{platform}</span>
                    <ArrowRight className="w-3 h-3 md:w-4 md:h-4 text-white/50 group-hover:text-black transform -rotate-45 transition-all" />
                  </motion.div>
                ))}
              </div>

            </div>
          </div>


        </div>
      </div>
    </section>
  );
}
