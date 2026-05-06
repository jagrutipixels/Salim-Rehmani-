import { motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';

export default function SectionRoundtable() {
  const { t } = useLanguage();

  const participants = [
    {
      id: 1,
      name: t("Salim I. Rehmani", "सलीम आई. रहमानी"),
      title: t("The Visionary Founder", "दूरदर्शी संस्थापक"),
      tags: [t("FOUNDER", "संस्थापक")],
      desc: t("He built a massive roofing company starting with almost nothing. Hear his honest thoughts on working hard and dreaming big.", "उन्होंने एक बहुत बड़ी रूफिंग कंपनी बनाई। कड़ी मेहनत और बड़े सपने देखने के बारे में उनके विचार सुनें।")
    },
    {
      id: 2,
      name: t("Karishma Awalegaonkar", "करिश्मा आवलेगांवकर"),
      title: t("The Storyteller", "कहानीकार"),
      tags: [t("BRANDING", "ब्रांडिंग")],
      desc: t("She explains how to make industrial businesses relatable, bridging the gap between heavy steel plates and human stories.", "वे बताती हैं कि कैसे भारी स्टील की प्लेटों और इंसानों की कहानियों के बीच संबंध बनाकर व्यवसायों को लोगों से जोड़ा जाए।")
    },
    {
      id: 3,
      name: t("Ankur Sir", "अंकुर सर"),
      title: t("The Market Expert", "बाज़ार विशेषज्ञ"),
      tags: [t("MARKET", "बाज़ार")],
      desc: t("He breaks down where the construction market in India is heading and how the fast-growing cities are changing.", "अंकुर सर समझाते हैं कि भारत में निर्माण बाजार किस दिशा में जा रहा है और तेजी से बढ़ते शहर कैसे बदल रहे हैं।")
    },
    {
      id: 4,
      name: t("Piyush Sir", "पीयूष सर"),
      title: t("The Tech Innovator", "तकनीक नवप्रवर्तक"),
      tags: [t("INNOVATION", "नवाचार")],
      desc: t("He introduces new software and smarter ways of engineering to modernize old-fashioned manufacturing.", "उन्होंने पुराने निर्माण के तरीकों को आधुनिक बनाने के लिए नए सॉफ्टवेयर और स्मार्ट इंजीनियरिंग के तरीके पेश किए हैं।")
    }
  ];

  return (
    <section className="py-32 bg-[#0a0a0a] w-full border-b border-white/10">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="mb-20 text-center"
        >
          <h2 className="font-display text-4xl md:text-6xl font-bold mb-6 text-white">
            {t("THE SPEAKERS", "वक्तागण")}
          </h2>
          <div className="w-16 h-[1px] bg-white mx-auto mb-6" />
          <p className="text-white/60 max-w-2xl mx-auto text-lg font-light">
            {t(
              "Hear directly from the actual people who know it best. From the founders to the tech innovators, we got their honest perspectives on the front lines of the industry.",
              "सीधे उन लोगों से सुनें जो इसे सबसे अच्छी तरह जानते हैं। संस्थापकों से लेकर तकनीक के जानकारों तक, हमने उद्योग के बारे में उनके सच्चे विचार जाने हैं।"
            )}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {participants.map((person, index) => (
            <motion.div
              key={person.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group relative overflow-hidden h-full"
            >
              <div className="h-full min-h-[400px] relative overflow-hidden group border border-white/20 bg-[#000000] p-8 flex flex-col justify-between hover:bg-white hover:text-black transition-colors duration-500">
                <div className="flex-1">
                  <div className="font-display text-6xl text-white/10 group-hover:text-black/10 font-bold mb-6 transition-colors">
                    0{person.id}
                  </div>
                  {person.tags.map(tag => (
                    <span key={tag} className="text-[10px] uppercase tracking-[0.3em] text-white/40 group-hover:text-black/50 mb-4 block transition-colors font-bold">
                      {tag}
                    </span>
                  ))}
                  <h3 className="text-2xl font-bold mb-2 italic font-serif text-white group-hover:text-black transition-colors">{person.name}</h3>
                  <p className="text-xs text-white/50 group-hover:text-black/50 tracking-wider uppercase mb-6 transition-colors font-semibold">{person.title}</p>
                </div>
                
                <div>
                  <div className="h-[1px] w-full bg-white/20 group-hover:bg-black/20 mb-6 transition-colors"></div>
                  <p className="text-sm text-white/70 group-hover:text-black/80 font-light leading-relaxed transform transition-colors">
                    "{person.desc}"
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
