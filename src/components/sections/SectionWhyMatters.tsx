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
            <span className="italic font-serif text-black/50">{t("HOW THE SAUSAGE IS MADE.", "परदे के पीछे क्या होता है।")}</span>
          </h2>
          
          <div className="space-y-8 text-xl font-light text-black/70 leading-relaxed text-left mx-auto max-w-3xl">
            <p>
              {t("Most companies just want to sell you their products. They build massive factories but never talk about the sleepless nights and the failures that got them there.", "ज़्यादातर कंपनियाँ सिर्फ़ अपने उत्पाद बेचना चाहती हैं। वे बड़े-बड़े कारख़ाने लगाती हैं लेकिन कभी उन रातों और असफलताओं के बारे में नहीं बतातीं जिन्होंने उन्हें यहाँ तक पहुँचाया।")}
            </p>
            <p>
              {t("We wanted to change that. We want to preserve the real stories. The gritty, unpolished truth of running a business in the real world. We believe that sharing the tough lessons can help the next generation of builders.", "हम इसे बदलना चाहते थे। हम असली कहानियों को सँजोना चाहते हैं। असली दुनिया में व्यापार चलाने का सच्चा अनुभव। हमारा मानना है कि इन मुश्किल सबकों को साझा करने से नए लोगों को मदद मिल सकती है।")}
            </p>
            <p className="text-black font-semibold text-2xl">
              {t("It's not just about what we build. It's about remembering how hard it was to build it.", "यह सिर्फ़ इसके बारे में नहीं है कि हम क्या बनाते हैं। यह याद रखने के बारे में है कि इसे बनाना कितना मुश्किल था।")}
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
