/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import SectionHero from './components/sections/SectionHero';
import SectionCoreIdea from './components/sections/SectionCoreIdea';
import SectionRoundtable from './components/sections/SectionRoundtable';
import SectionWhyMatters from './components/sections/SectionWhyMatters';
import SectionSeason1 from './components/sections/SectionSeason1';
import SectionVisualization from './components/sections/SectionVisualization';
import SectionEcosystem from './components/sections/SectionEcosystem';
import SectionVisualDirection from './components/sections/SectionVisualDirection';
import SectionImpact from './components/sections/SectionImpact';
import SectionRoadmap from './components/sections/SectionRoadmap';
import SectionFinal from './components/sections/SectionFinal';
import SectionContact from './components/sections/SectionContact';
import { LanguageProvider } from './context/LanguageContext';
import ScrollToTop from './components/ScrollToTop';

export default function App() {
  return (
    <LanguageProvider>
      <main className="bg-[#000] min-h-screen text-white font-sans selection:bg-white selection:text-black relative overflow-x-hidden">
        <div className="fixed inset-0 pointer-events-none opacity-[0.15] z-0" style={{ background: 'radial-gradient(circle at 80% 20%, var(--color-warm-amber) 0%, transparent 40%), radial-gradient(circle at 20% 80%, var(--color-brand-navy) 0%, transparent 40%)' }}></div>
        <div className="relative z-10">
          <Navbar />
          <div id="hero"><SectionHero /></div>
          <div id="core-idea"><SectionCoreIdea /></div>
          <div id="roundtable"><SectionRoundtable /></div>
          <div id="why-matters"><SectionWhyMatters /></div>
          <div id="season1"><SectionSeason1 /></div>
          <div id="visualization"><SectionVisualization /></div>
          <div id="ecosystem"><SectionEcosystem /></div>
          <div id="visual-direction"><SectionVisualDirection /></div>
          <div id="impact"><SectionImpact /></div>
          <div id="roadmap"><SectionRoadmap /></div>
          <div id="final"><SectionFinal /></div>
          <div id="contact"><SectionContact /></div>
        </div>
        <ScrollToTop />
      </main>
    </LanguageProvider>
  );
}

