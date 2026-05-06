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
              {t("THE LOOK & FEEL", "साज-सज्जा")}
            </h2>
            <p className="text-black/80 text-lg italic font-serif">
              {t("Making it look as good as it sounds.", "दिखने में उतना ही अच्छा, जितना सुनने में।")}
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
              "हम केवल इसे पढ़ने योग्य नहीं बल्कि सुंदर बनाना चाहते हैं। यहाँ अंतिम डिज़ाइन की एक झलक है।"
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
                  01 / {t("The Fonts", "फ़ॉन्ट")}
                </span>
                <h3 className="text-4xl md:text-5xl font-serif italic text-black mb-6">
                  Playfair Display <span className="font-sans not-italic font-bold text-black/70">& Space Grotesk</span>
                </h3>
                <p className="text-black/70 max-w-lg font-light leading-relaxed text-lg">
                  {t(
                    "We use classic, easy-to-read text mixed with modern, bold headlines. This makes the text look professional and timeless.",
                    "हम आधुनिक और बोल्ड हेडलाइन्स के साथ, पढ़ने में आसान और क्लासिक टेक्स्ट का उपयोग करते हैं।"
                  )}
                </p>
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
                  02 / {t("The Colors", "रंग")}
                </span>
                <div className="flex gap-4 mb-8">
                  <div className="w-12 h-12 bg-[#000] ring-1 ring-black/20 rounded-full"></div>
                  <div className="w-12 h-12 bg-[#333] ring-1 ring-black/20 rounded-full"></div>
                  <div className="w-12 h-12 bg-white ring-1 ring-black/20 rounded-full"></div>
                </div>
                <h4 className="text-2xl font-bold text-black mb-4">
                  {t("Black & White", "काला और सफेद")}
                </h4>
                <p className="text-black/60 text-sm font-light leading-relaxed">
                  {t(
                    "Keeping it simple. No distractions. Black, white, and shades of gray create a serious, focused reading environment.",
                    "सरल और बिना किसी अड़चन के। काला, सफेद और ग्रे रंग एक गंभीर और ध्यान केंद्रित करने वाला माहौल बनाते हैं।"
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
                    03 / {t("The Layout", "लेआउट")}
                  </span>
                  <h4 className="text-3xl font-bold text-black mb-4">
                    {t("Room to Breathe", "खुलापन")}
                  </h4>
                  <p className="text-black/70 font-light leading-relaxed text-lg">
                    {t(
                      "We don't cram too much text onto one page. We leave plenty of space so reading doesn't feel like a chore.",
                      "हम एक पेज पर बहुत सारा टेक्स्ट नहीं भरते। हम काफी जगह छोड़ते हैं ताकि पढ़ना एक बोझ न लगे।"
                    )}
                  </p>
                </div>
                
                <div className="md:w-2/3 w-full bg-[#f9f9f9] p-8 border border-black/10 rounded-md">
                   <div className="w-1/2 h-2 bg-black/20 rounded mb-4"></div>
                   <div className="w-3/4 h-8 bg-black/40 rounded mb-8"></div>
                   <div className="w-full h-1 bg-black/10 rounded mb-4"></div>
                   <div className="w-[90%] h-1 bg-black/10 rounded mb-4"></div>
                   <div className="w-4/5 h-1 bg-black/10 rounded"></div>
                </div>
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
