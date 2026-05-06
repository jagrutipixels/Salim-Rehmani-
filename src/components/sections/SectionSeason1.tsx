import { motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';

export default function SectionSeason1() {
  const { t } = useLanguage();

  const episodes = [
    { 
      id: 1, 
      title: t("Starting From Scratch", "शून्य से शुरुआत"), 
      format: t("The Beginning", "शुरुआत"), 
      desc: t("How to build an empire when you start with nothing. A story of pure guts and hard work.", "बिना किसी सहारे के एक साम्राज्य कैसे खड़ा करें। हिम्मत और कड़ी मेहनत की एक कहानी।") 
    },
    { 
      id: 2, 
      title: t("Trust Over Contracts", "कागज़ों से ज़्यादा भरोसे की कीमत"), 
      format: t("Doing Business", "व्यापार"), 
      desc: t("Why your word and a handshake still matter more than any signed paper in the real world.", "असली दुनिया में किसी दस्तावेज़ पर हस्ताक्षर करने से ज़्यादा एक-दूसरे पर भरोसा और ज़ुबान क्यों मायने रखती है।") 
    },
    { 
      id: 3, 
      title: t("The Future of Building", "निर्माण का भविष्य"), 
      format: t("Looking Ahead", "आगे की सोच"), 
      desc: t("How new technology is changing the old-school construction industry for the better.", "नई तकनीक कैसे पुराने निर्माण उद्योग को बेहतर बनाने के लिए बदल रही है।") 
    },
    { 
      id: 4, 
      title: t("Making Steel Sexy", "स्टील को आकर्षक बनाना"), 
      format: t("Marketing", "मार्केटिंग"), 
      desc: t("How to get people to actually care about industrial products and B2B businesses.", "औद्योगिक उत्पादों और बी-2-बी व्यवसायों में लोगों की दिलचस्पी कैसे जगाएँ।") 
    },
    { 
      id: 5, 
      title: t("Passing the Baton", "नेतृत्व सौंपना"), 
      format: t("Leadership", "नेतृत्व"), 
      desc: t("Building a company strong enough to survive when the founder steps away.", "एक ऐसी कंपनी बनाना जो संस्थापक के जाने के बाद भी मजबूती से खड़ी रहे।") 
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
            <span className="text-black uppercase tracking-[0.2em] text-xs font-bold">{t("The Library", "अध्याय सूची")}</span>
          </div>
          <h2 className="font-display text-5xl md:text-7xl font-bold uppercase tracking-tight">
            {t("Building From", "जमीन से")} <br/> 
            <span className="text-black/40 italic font-serif">{t("The Ground Up", "निर्माण तक")}</span>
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
              className="group relative cursor-pointer"
            >
              <div className="bg-[#f9f9f9] border border-black/5 overflow-hidden relative p-8 flex flex-col justify-between hover:bg-black hover:text-white transition-colors duration-500 h-full min-h-[300px]">
                
                <div className="flex justify-between items-start mb-12">
                  <div className="text-black group-hover:text-white text-xs font-bold tracking-[0.2em] font-mono transition-colors">{t("CHAPTER", "अध्याय")} 0{ep.id}</div>
                  <div className="text-[10px] text-black/40 group-hover:text-white/40 uppercase tracking-[0.2em] transition-colors">{ep.format}</div>
                </div>

                <div>
                  <h3 className="font-serif text-3xl italic font-medium mb-4">{ep.title}</h3>
                  <div className="h-[1px] w-12 bg-black/10 group-hover:bg-white/20 mb-4 group-hover:w-full transition-all duration-700 ease-out" />
                  <p className="text-black/70 group-hover:text-white/70 text-sm leading-relaxed font-light transition-colors">{ep.desc}</p>
                </div>

              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
