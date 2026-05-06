import { motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';

export default function SectionVisualDirection() {
  const { t } = useLanguage();

  return (
    <section className="py-32 bg-[#eeeeee] border-b border-black/10">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between md:items-end mb-16 gap-8 text-black">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-4">
              {t("THE LOOK & FEEL", "कैसा होगा डिजाइन")}
            </h2>
            <p className="text-black/80 text-lg italic font-serif">
              {t("Making it look as good as it sounds.", "सुनने के साथ-साथ देखने में भी शानदार।")}
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:text-right max-w-sm text-black/60 font-light text-sm"
          >
            {t(
              "We don't just want this content to be readable. We want it to be beautiful. Here is a sneak peek of how we will design the final assets.",
              "हम सिर्फ लिखने पर नहीं, इसे खूबसूरत बनाने पर भी ध्यान देते हैं। यहाँ एक छोटी सी झलक है कि ये कैसा दिखेगा।"
            )}
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="col-span-1 md:col-span-2 bg-white border border-black/10 p-8 md:p-12 flex flex-col justify-between min-h-[400px] group hover:border-black/30 transition-colors rounded-md shadow-sm"
          >
             <div>
                <span className="text-xs font-mono text-black/50 tracking-widest uppercase mb-6 block font-bold">
                  01 / {t("Cinematic Production", "सिनेमैटिक प्रोडक्शन")}
                </span>
                <h3 className="text-4xl md:text-5xl font-serif italic text-black mb-6">
                  {t("Cinema Grade", "सिनेमा लेवल")} <span className="font-sans not-italic font-bold text-black/70">{t("Visuals", "वीडियो क्वालिटी")}</span>
                </h3>
                <p className="text-black/70 max-w-lg font-light leading-relaxed text-lg">
                  {t(
                    "We use high-end production standards to capture every story with cinematic clarity. Our approach focuses on high-grade visuals that bring out the true depth and emotion of every conversation.",
                    "हम बेहतरीन प्रोडक्शन स्टैंडर्ड्स का इस्तेमाल करते हैं ताकि हर कहानी को साफ़ और सुंदर तरीके से दिखाया जा सके। हमारा फोकस ऐसी वीडियो क्वालिटी पर है जो हर बातचीत की गहराई और भावनाओं को खूबसूरती से पेश करे।"
                  )}
                </p>
             </div>
             <div className="mt-8 flex gap-4 text-[10px] items-center text-black/40 font-bold tracking-widest">
                <span className="border border-black/10 px-3 py-1 rounded">{t("CINEMATIC GRADE", "सिनेमैटिक लेवल")}</span>
                <span className="border border-black/10 px-3 py-1 rounded">{t("PREMIUM QUALITY", "बेहतरीन क्वालिटी")}</span>
                <span className="border border-black/10 px-3 py-1 rounded">{t("DOCUMENTARY LOOK", "डॉक्यूमेंट्री लुक")}</span>
             </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="bg-[#fcfcfc] border border-black/10 p-8 md:p-12 flex flex-col justify-between min-h-[400px] group hover:border-black/30 transition-colors rounded-md shadow-sm"
          >
             <div>
                <span className="text-xs font-mono text-black/50 tracking-widest uppercase mb-6 block font-bold">
                  02 / {t("Color Grading", "कलर ग्रेडिंग")}
                </span>
                <div className="flex gap-4 mb-8">
                  <div className="w-12 h-12 bg-[#000] ring-1 ring-black/20 rounded-full"></div>
                  <div className="w-12 h-12 bg-[#222] ring-1 ring-black/20 rounded-full shadow-inner"></div>
                  <div className="w-12 h-12 bg-[#eeeeee] ring-1 ring-black/20 rounded-full"></div>
                </div>
                <h4 className="text-2xl font-bold text-black mb-4">
                  {t("The Nordic Tone", "प्रोफेशनल लुक")}
                </h4>
                <p className="text-black/60 text-sm font-light leading-relaxed">
                  {t(
                    "Each frame is color-graded to a neutral, moody palette. This creates a focused, high-end atmosphere suitable for serious leadership conversations.",
                    "हर सीन को प्रोफेशनल तरीके से एडिट किया जाता है ताकि रंगों का तालमेल सही रहे और वीडियो देखने में काफी प्रीमियम और गंभीर लगे।"
                  )}
                </p>
             </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="col-span-1 md:col-span-3 bg-white border border-black/10 p-8 md:p-12 flex flex-col justify-between group hover:border-black/30 transition-colors rounded-md shadow-sm"
          >
             <div className="flex flex-col md:flex-row gap-12 items-center">
                <div className="md:w-1/3">
                  <span className="text-xs font-mono text-black/50 tracking-widest uppercase mb-6 block font-bold">
                    03 / {t("Documentary Style", "डॉक्यूमेंट्री स्टाइल")}
                  </span>
                  <h4 className="text-3xl font-bold text-black mb-4">
                    {t("Unpolished Truth", "सच्ची और सीधी बात")}
                  </h4>
                  <p className="text-black/70 font-light leading-relaxed text-lg">
                    {t(
                      "We focus on authentic reactions and raw moments. Our minimalist layout and slow-paced transitions ensure the viewer stays focused on the story, not the distractions.",
                      "हम बनावटीपन से दूर रीयल रिएक्शंस पर ध्यान देते हैं। हमारी एडिटिंग एकदम साफ और शांत होती है ताकि आपका पूरा ध्यान सिर्फ कहानी और लीडर्स की बातों पर रहे।"
                    )}
                  </p>
                </div>
                
                <div className="md:w-2/3 w-full bg-[#f9f9f9] p-8 border border-black/10 rounded-md relative overflow-hidden h-[200px] flex items-center justify-center">
                   <div className="absolute inset-0 bg-gradient-to-br from-gray-200 to-transparent opacity-50"></div>
                   <div className="relative z-10 text-center">
                      <div className="w-12 h-12 border-2 border-black/20 rounded-full flex items-center justify-center mx-auto mb-4">
                         <div className="w-0 h-0 border-t-[6px] border-t-transparent border-l-[10px] border-l-black/40 border-b-[6px] border-b-transparent ml-1"></div>
                      </div>
                      <div className="text-[10px] font-bold tracking-[0.3em] text-black/30">CINEMATIC 4K</div>
                   </div>
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
