import { motion } from 'motion/react';
import { useLanguage } from '../../context/LanguageContext';

export default function SectionRoadmap() {
  const { t } = useLanguage();

  const phases = [
    { number: "01", title: t("Planning & Topic Ideas", "योजना और विषय"), subtitle: t("STEP", "चरण") + " 1", desc: t("We figure out what we want to talk about, find the best stories, and plan the big picture.", "हम तय करते हैं कि हमें किन विषयों पर बात करनी है, बेहतरीन कहानियाँ खोजते हैं और पूरी योजना बनाते हैं।") },
    { number: "02", title: t("Doing the Interviews", "साक्षात्कार"), subtitle: t("STEP", "चरण") + " 2", desc: t("We sit down with the leaders, record the conversations, and write them up into clear, engaging articles.", "हम लीडर्स के साथ बैठकर बातचीत रिकॉर्ड करते हैं और उसे साफ़ और दिलचस्प लेखों में बदलते हैं।") },
    { number: "03", title: t("Making It Look Good", "रूप-रंग और डिज़ाइन"), subtitle: t("STEP", "चरण") + " 3", desc: t("We take the written articles and turn them into beautiful website pages, social media posts, and quick summaries.", "हम इन लेखों को शानदार वेबसाइट पेज, सोशल मीडिया पोस्ट और छोटे सारांश में बदलते हैं।") },
    { number: "04", title: t("Sharing With The World", "दुनिया तक पहुँचाना"), subtitle: t("STEP", "चरण") + " 4", desc: t("We launch the content online, getting it in front of the right people.", "हम इस सामग्री को ऑनलाइन लॉन्च करते हैं और सही लोगों तक पहुँचाते हैं।") },
  ];

  return (
    <section className="py-32 bg-[#eeeeee] relative border-b border-black/10">
      <div className="max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-24 text-center"
        >
          <div className="inline-block border border-black/20 px-4 py-1 rounded-full text-xs uppercase tracking-widest text-black mb-6 font-bold">
            {t("The Plan", "हमारी योजना")}
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-bold text-black">{t("HOW WE DO IT", "हम यह कैसे करते हैं")}</h2>
        </motion.div>

        <div className="relative">
          {/* Vertical line desktop */}
          <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-[1px] bg-black/10 -translate-x-1/2" />
          
          <div className="space-y-6 md:space-y-0">
            {phases.map((phase, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div 
                  key={phase.number}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                  className={`flex flex-col md:flex-row items-center justify-between w-full relative ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* Timeline Dot */}
                  <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-black z-10 ring-4 ring-[#eeeeee]" />
                  
                  {/* Content Box */}
                  <div className={`w-full md:w-[45%] flex flex-col ${isEven ? 'md:items-start md:text-left' : 'md:items-end md:text-right'} group p-4`}>
                    <div className="bg-white border border-black/5 p-8 w-full hover:shadow-lg transition-shadow duration-500 relative overflow-hidden rounded-md text-left">
                      <div className="absolute top-0 right-0 p-4 font-display text-6xl font-bold text-black/5 select-none pointer-events-none group-hover:scale-110 transition-transform duration-700">
                        {phase.number}
                      </div>
                      <div className="text-black/50 text-xs uppercase tracking-widest font-bold mb-2">{phase.subtitle}</div>
                      <h3 className="font-display text-3xl font-bold mb-2 text-black">{phase.title}</h3>
                      <p className="text-black/70 font-light leading-relaxed text-base">
                        {phase.desc}
                      </p>
                    </div>
                  </div>
                  <div className="hidden md:block w-[45%]" />
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
