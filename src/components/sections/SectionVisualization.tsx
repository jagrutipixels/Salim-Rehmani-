import { motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';

export default function SectionVisualization() {
  const { t } = useLanguage();

  return (
    <section className="py-32 bg-white relative border-b border-black/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-black/50 uppercase tracking-[0.2em] text-xs font-bold mb-4"
          >
            {t("The Structure", "रूपरेखा")}
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="font-display text-4xl md:text-5xl font-bold text-black"
          >
            {t("HOW WE TELL THE STORY", "कहानी बताने का तरीका")}
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 h-auto md:h-[600px] mt-16">
          {/* Main Large Block */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="md:col-span-8 relative group overflow-hidden bg-[#000000] p-8 md:p-12 flex flex-col justify-between min-h-[400px] md:min-h-0"
          >

            <div>
               <div className="text-white/50 font-mono text-xs uppercase tracking-widest mb-6">
                 {t("The Main Event", "खास बातचीत")}
               </div>
               <h3 className="text-4xl md:text-6xl font-serif italic text-white mb-6">
                 {t("Deep Dive", "गहरी चर्चा")} <br/> {t("Interviews", "इंटरव्यू")}
               </h3>
               <p className="text-white/70 text-xl max-w-lg leading-relaxed font-light">
                 {t(
                   "Long, unedited conversations with industry leaders. We talk about the real struggles, the near-bankruptcies, and the lessons you can't learn in business school.",
                   "बड़े लोगों के साथ लंबी और बिना किसी काट-छाँट की बातें। हम उन मुश्किलों और सबकों पर चर्चा करते हैं जो किसी स्कूल में नहीं सिखाए जाते।"
                 )}
               </p>
            </div>
            <div className="flex items-center gap-4 mt-12 text-white/50">
               <span className="w-12 h-[1px] bg-white/50"></span>
               <span className="text-xs uppercase tracking-[0.2em]">
                 {t("Full transparency", "पूरी पारदर्शिता")}
               </span>
            </div>
          </motion.div>

          {/* Side Blocks */}
          <div className="md:col-span-4 flex flex-col gap-6 h-auto md:h-full">
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="flex-1 relative group overflow-hidden bg-[#0a0a0a] p-8 flex flex-col justify-between min-h-[200px]"
            >
              <div>
                <div className="text-white/50 font-mono text-xs uppercase tracking-widest mb-4">
                  {t("The Summary", "सारांश")}
                </div>
                <h4 className="text-3xl font-bold text-white mb-3">
                  {t("Quick Reads", "छोटी कहानियाँ")}
                </h4>
                <p className="text-white/60 text-lg font-light">
                  {t("The main takeaways summed up in 5 minutes for busy people.", "व्यस्त लोगों के लिए 5 मिनट में मुख्य जानकारियाँ।")}
                </p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex-1 relative group overflow-hidden bg-[#0a0a0a] p-8 flex flex-col justify-between min-h-[200px]"
            >
              <div>
                <div className="text-white/50 font-mono text-xs uppercase tracking-widest mb-4">
                  {t("The Proof", "सच्चे उदाहरण")}
                </div>
                <h4 className="text-3xl font-bold text-white mb-3">
                  {t("Real Examples", "रीयल लाइफ केस स्टडी")}
                </h4>
                <p className="text-white/60 text-lg font-light">
                  {t(
                    "Actual case studies showing how these ideas work on real construction sites.",
                    "असली उदाहरण जो बताते हैं कि रीयल दुनिया में ये आइडिया कैसे काम करते हैं।"
                  )}
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
