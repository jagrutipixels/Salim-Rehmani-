import { motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';

export default function SectionSeason1() {
  const { t } = useLanguage();

  const episodes = [
    { 
      id: 1, 
      title: t("Starting From Scratch", "जीरो से शुरुआत"), 
      format: t("The Beginning", "शुरुआत"), 
      desc: t("The raw story of Salim I. Rehmani's journey from a small shop to a leading industry name. Explore the risks, the failures, and the 'never-give-up' attitude required to build an empire.", "सलीम आई. रहमानी के एक छोटी सी दुकान से लेकर इंडस्ट्री का बड़ा नाम बनने तक का सफर। उनकी रिस्क लेने की क्षमता और हार न मानने वाले जज्बे की कहानी।"),
      lessons: [
        t("Managing early-stage financial risks", "शुरुआती दौर के आर्थिक जोखिमों को संभालना"),
        t("Finding your first big client", "अपना पहला बड़ा ग्राहक ढूंढना"),
        t("Keeping the hunger alive", "काम के प्रति लगन बनाए रखना")
      ]
    },
    { 
      id: 2, 
      title: t("Trust Over Contracts", "कागजों से ऊपर भरोसा"), 
      format: t("Doing Business", "बिजनेस की बातें"), 
      desc: t("In the world of construction, your name is everything. Discover why Faisal Roofing prioritizes long-term relationships and integrity over short-term legal wins.", "निर्माण की दुनिया में आपका नाम ही सब कुछ है। जानिए क्यों फैसल रूफिंग कानूनी जीत से ज्यादा आपसी रिश्तों और ईमानदारी को जरूरी मानती है।"),
      lessons: [
        t("The power of a handshake deal", "जुबान और भरोसे की ताकत"),
        t("Dealing with difficult vendors", "मुश्किल वेंडर्स के साथ काम करना"),
        t("Building a multi-decade reputation", "बरसों की साख बनाना")
      ]
    },
    { 
      id: 3, 
      title: t("The Future of Building", "निर्माण का भविष्य"), 
      format: t("Looking Ahead", "आगे की सोच"), 
      desc: t("Modern engineering meets traditional wisdom. A look into how software, automation, and smarter materials are cleaning up the dusty, old construction sites of India.", "पुरानी सूझबूझ और नई इंजीनियरिंग का मेल। देखिए कैसे सॉफ्टवेयर और ऑटोमेशन से भारत के पुराने निर्माण के तरीकों को बदला जा रहा है।"),
      lessons: [
        t("Adopting tech without losing quality", "क्वालिटी को बनाए रखते हुए तकनीक अपनाना"),
        t("Efficiency in material usage", "सामान के सही इस्तेमाल से बचत"),
        t("Modern safety standards", "सुरक्षा के आधुनिक तरीके")
      ]
    },
    { 
      id: 4, 
      title: t("Marketing Steel", "मार्केटिंग का जलवा"), 
      format: t("Marketing", "मार्केटिंग"), 
      desc: t("Industrial products don't have to be boring. Learn how to tell human stories even when your product is cold, hard steel sheets.", "इंडस्ट्रियल सामान का विज्ञापन बोरिंग होना जरूरी नहीं। सीखिए कि लोहे की चादरों जैसी चीजों के पीछे छिपी इंसानी कहानियों को कैसे सबके सामने लाएं।"),
      lessons: [
        t("B2B storytelling techniques", "बी-2-बी मार्केटिंग के तरीके"),
        t("Building an emotional brand", "ब्रांड को लोगों की भावनाओं से जोड़ना"),
        t("Digital reach in heavy industry", "भारी उद्योग में डिजिटल पहुंच")
      ]
    },
    { 
      id: 5, 
      title: t("Passing the Baton", "जिम्मेदारी सौंपना"), 
      format: t("Leadership", "लीडरशिप"), 
      desc: t("The hardest part of building a business is letting go. How to train the next generation to lead without diluting the founder's original vision.", "बिजनेस बनाने का सबसे कठिन हिस्सा है जिम्मेदारी दूसरों को सौंपना। अगली पीढ़ी को लीडर बनाना ताकि कंपनी का असली विज़न बना रहे।"),
      lessons: [
        t("Empowering middle management", "मिडिल मैनेजमेंट को ताकत देना"),
        t("Preserving company culture", "कंपनी के माहौल को बचाए रखना"),
        t("Conflict resolution in business", "बिजनेस में विवादों का समाधान")
      ]
    },
  ];

  return (
    <section className="py-32 bg-white text-black overflow-hidden relative border-b border-black/10">
      <div className="max-w-6xl mx-auto px-6 mb-20 relative z-10">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
        >
          <div className="flex items-center gap-4 mb-4">
            <span className="w-2 h-2 bg-black" />
            <span className="text-black uppercase tracking-[0.2em] text-xs font-bold">{t("The Library", "कहानियां")}</span>
          </div>
          <h2 className="font-display text-4xl md:text-7xl font-bold uppercase tracking-tight">
            {t("Building From", "जमीन से")} <br/> 
            <span className="text-black/40 italic font-serif">{t("The Ground Up", "शुरुआत तक")}</span>
          </h2>
        </motion.div>
      </div>

      <div className="max-w-6xl mx-auto px-6">
        <div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8"
        >
          {episodes.map((ep, index) => (
            <motion.div 
              key={ep.id} 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="bg-[#f9f9f9] border border-black/5 overflow-hidden relative p-6 md:p-8 flex flex-col justify-between hover:bg-black hover:text-white transition-colors duration-500 h-full min-h-[400px] md:min-h-[450px]">
                
                <div>
                  <div className="flex justify-between items-start mb-8">
                    <div className="text-black group-hover:text-white text-xs font-bold tracking-[0.2em] font-mono transition-colors">{t("CHAPTER", "भाग")} 0{ep.id}</div>
                    <div className="text-[10px] text-black/40 group-hover:text-white/40 uppercase tracking-[0.2em] transition-colors">{ep.format}</div>
                  </div>

                  <h3 className="font-serif text-3xl italic font-medium mb-4">{ep.title}</h3>
                  <div className="h-[1px] w-12 bg-black/10 group-hover:bg-white/20 mb-6 group-hover:w-full transition-all duration-700 ease-out" />
                  <p className="text-black/70 group-hover:text-white/70 text-sm leading-relaxed font-light transition-colors mb-8">
                    {ep.desc}
                  </p>
                </div>

                <div className="space-y-4">
                  <div className="text-[10px] uppercase tracking-widest font-bold text-black/30 group-hover:text-white/40 mb-2">
                    {t("WHAT YOU'LL LEARN", "क्या सीखने मिलेगा")}
                  </div>
                  <ul className="space-y-2">
                    {ep.lessons.map((lesson, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-black/60 group-hover:text-white/60 font-light">
                        <span className="w-1 h-1 rounded-full bg-black/20 group-hover:bg-white/30 mt-1.5 shrink-0" />
                        {lesson}
                      </li>
                    ))}
                  </ul>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>

  );
}
