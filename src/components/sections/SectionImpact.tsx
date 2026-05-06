import { motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';

export default function SectionImpact() {
  const { t } = useLanguage();

  const impacts = [
    { id: "01", title: t("BUILDING AUTHORITY", "पहचान बनाना"), desc: t("Making Faisal Roofing Solution the name everyone looks up to in the industry.", "फैसल रूफिंग सोल्यूशन को इंडस्ट्री में एक ऐसा नाम बनाना जिसे सब आदर्श मानें।") },
    { id: "02", title: t("THE FOUNDER'S VOICE", "संस्थापक की आवाज़"), desc: t("Helping Salim I. Rehmani share his ideas with a wider audience.", "सलीम आई. रहमानी के विचारों को ज़्यादा से ज़्यादा लोगों तक पहुँचाना।") },
    { id: "03", title: t("EARNING TRUST", "भरोसा जीतना"), desc: t("Being open and honest to build strong relationships with clients.", "ग्राहकों के साथ मज़बूत संबंध बनाने के लिए पूरी तरह ईमानदार और पारदर्शी होना।") },
    { id: "04", title: t("PRESERVING THE JOURNEY", "सफ़र को सँजोना"), desc: t("Writing down the tough lessons so the next generation can learn from them.", "कठिन सबकों को लिखना ताकि आने वाली पीढ़ी उनसे सीख सके।") },
    { id: "05", title: t("ATTRACTING THE BEST", "बेहतरीन लोगों को जोड़ना"), desc: t("Showing the company culture to attract great employees and partners.", "कंपनी की संस्कृति को दिखाना ताकि शानदार कर्मचारी और भागीदार जुड़ सकें।") },
    { id: "06", title: t("STAYING RELEVANT", "आधुनिक बने रहना"), desc: t("Bringing an old-school industry into the modern digital world.", "एक पुराने उद्योग को आधुनिक डिजिटल दुनिया में लाना।") },
  ];

  return (
    <section className="py-32 bg-[#111111] relative overflow-hidden border-b border-black/10">
      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-24"
        >
          <div className="inline-block border border-white/20 px-4 py-1 rounded-full text-xs uppercase tracking-widest text-white mb-6 font-bold">
            {t("The Goal", "हमारा लक्ष्य")}
          </div>
          <h2 className="font-display text-5xl md:text-7xl font-bold mb-6 text-white">{t("THE RESULTS", "नतीजे")}</h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16">
          {impacts.map((impact, i) => (
            <motion.div
              key={impact.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="group relative"
            >
              <div className="absolute -top-10 left-0 text-7xl font-display font-bold text-white/5 group-hover:text-white/10 transition-colors duration-500 pointer-events-none">
                {impact.id}
              </div>
              <h3 className="text-xl font-bold tracking-wide mb-4 text-white group-hover:text-white transition-colors block relative z-10">
                {impact.title}
              </h3>
              <p className="text-white/60 font-light leading-relaxed relative z-10 group-hover:text-white transition-colors">
                {impact.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
