import { MotionConfig } from 'motion/react';
import { t } from './content';
import { Nav } from './components/Nav';
import { Hero } from './components/Hero';
import { Features } from './components/Features';
import { AiCoach } from './components/AiCoach';
import { HowItWorks } from './components/HowItWorks';
import { Showcase } from './components/Showcase';
import { Download } from './components/Download';
import { Changelog } from './components/Changelog';
import { Community } from './components/Community';
import { Faq } from './components/Faq';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-white">
        {t.meta.skip}
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <AiCoach />
        <Features />
        <HowItWorks />
        <Showcase />
        <Download />
        <Changelog />
        <Community />
        <Faq />
      </main>
      <Footer />
    </MotionConfig>
  );
}
