import { useLanguage } from '../../context/LanguageContext';

export default function SectionContact() {
  const { t } = useLanguage();

  return (
    <footer className="pt-24 pb-32 bg-[#111111] text-center relative flex flex-col items-center px-6">
      <div className="max-w-4xl mx-auto px-6 mb-16">
        <h2 className="font-display text-2xl md:text-4xl font-medium tracking-tight text-white mb-6">
          {t("Building More Than Industry.", "सिर्फ काम ही नहीं,")} <br/><span className="text-white/60 italic font-serif">{t("Building Legacy.", "हम एक पहचान बना रहे हैं।")}</span>
        </h2>
        
        <button className="mt-8 text-[10px] uppercase tracking-[0.2em] font-medium border border-white/20 px-8 py-3 text-white hover:bg-white hover:text-black transition-colors">
          {t("Contact The Founder", "हमसे बात करें")}
        </button>
      </div>

      <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12 text-[8px] md:text-[10px] text-white/40 uppercase tracking-[0.4em]">
        <span className="hover:text-white transition-colors">FAISAL ROOFING SOLUTION</span>
        <div className="hidden md:block w-1 h-1 rounded-full bg-white/40"></div>
        <span className="hover:text-white transition-colors">{t("Conversations With Builders", "निर्माताओं के साथ बातचीत")}</span>
        <div className="hidden md:block w-1 h-1 rounded-full bg-white/40"></div>
        <span className="hover:text-white transition-colors">© {new Date().getFullYear()}</span>
      </div>
    </footer>
  );
}
