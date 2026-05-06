import { motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';

export default function SectionWhyMatters() {
  const { t } = useLanguage();

  return (
    <section className="relative py-32 bg-[#eeeeee] text-black overflow-hidden border-b border-black/10">
      <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
        >
          <div className="text-black text-xs uppercase tracking-[0.3em] font-bold mb-8">
            {t("Why Are We Doing This?", "हम ऐसा क्यों कर रहे हैं?")}
          </div>
          <h2 className="font-display text-4xl md:text-5xl lg:text-7xl font-bold mb-12 leading-[1.05]">
            {t("NOBODY TALKS ABOUT", "कोई इस बारे में बात नहीं करता कि")} <br className="hidden md:block"/>
            <span className="italic font-serif text-black/50">{t("HOW THE SAUSAGE IS MADE.", "कि परदे के पीछे असलियत क्या है।")}</span>
          </h2>
          
          <div className="space-y-8 text-xl font-light text-black/70 leading-relaxed text-left mx-auto max-w-3xl">
            <p>
              {t("Most companies just want to sell you their products. They build massive factories but never talk about the sleepless nights and the failures that got them there.", "ज्यादातर कंपनियां अपनी चीजें बेचना चाहती हैं। वो बड़ी फैक्टरियां तो खड़ी कर देते हैं, पर कभी उन रातों और मुश्किल दिनों की बात नहीं करते जिनकी वजह से वो वहां पहुंचे।")}
            </p>
            <p>
              {t("We wanted to change that. We want to preserve the real stories. The gritty, unpolished truth of running a business in the real world. We believe that sharing the tough lessons can help the next generation of builders.", "हम इसे बदलना चाहते थे। हम असली कहानियों को बचाकर रखना चाहते हैं - वो सच जो रीयल दुनिया में बिजनेस चलाने पर मिलता है। हमें यकीन है कि इन मुश्किलों से सीखकर आने वाली पीढ़ी को भी मदद मिलेगी।")}
            </p>
            <p className="text-black font-semibold text-2xl">
              {t("It's not just about what we build. It's about remembering how hard it was to build it.", "ये सिर्फ इसके बारे में नहीं है कि हम क्या बना रहे हैं। ये याद रखने के बारे में भी है कि उसे बनाना कितना मुश्किल था।")}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
