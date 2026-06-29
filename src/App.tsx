import { useState, useEffect, useCallback, useRef } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import TheSpark from './components/TheSpark';
import IdeaMaturity from './components/IdeaMaturity';
import ValueCreation from './components/ValueCreation';
import BusinessModelCanvas from './components/BusinessModelCanvas';
import MarketCustomer from './components/MarketCustomer';
import CompetitorAnalysis from './components/CompetitorAnalysis';
import MarketingPlan from './components/MarketingPlan';
import RevenueModel from './components/RevenueModel';
import IntermediationAnalysis from './components/IntermediationAnalysis';
import InteractiveDemo from './components/InteractiveDemo';
import Roadmap from './components/Roadmap';

const sectionIds: string[] = [
  'landing',
  'spark',
  'maturity',
  'value',
  'canvas',
  'market',
  'competitors',
  'marketing',
  'revenue',
  'intermediation',
  'demo',
  'roadmap',
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('landing');
  // Track which sections are currently intersecting to pick the best one
  const visibleSectionsRef = useRef<Map<string, number>>(new Map());

  // ─── 1. Scroll Synchronization via IntersectionObserver ───────────────
  useEffect(() => {
    // rootMargin creates a horizontal band across the middle 40% of the viewport.
    // Only sections overlapping this band count as "visible".
    // threshold: [0, 0.25, 0.5, 0.75, 1] gives us fine-grained visibility ratios.
    const observer = new IntersectionObserver(
      (entries: IntersectionObserverEntry[]) => {
        const visible = visibleSectionsRef.current;

        entries.forEach((entry) => {
          const id = entry.target.id;
          if (entry.isIntersecting) {
            visible.set(id, entry.intersectionRatio);
          } else {
            visible.delete(id);
          }
        });

        // Pick the section with the highest intersection ratio
        if (visible.size > 0) {
          let bestId = '';
          let bestRatio = 0;
          visible.forEach((ratio, id) => {
            if (ratio > bestRatio) {
              bestRatio = ratio;
              bestId = id;
            }
          });
          if (bestId) {
            setActiveSection(bestId);
          }
        }
      },
      {
        root: null,
        // Top 30% and bottom 30% are excluded → only the middle 40% of viewport triggers
        rootMargin: '-30% 0px -30% 0px',
        threshold: [0, 0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9, 1],
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // ─── 2. Slide-like Keyboard Navigation (ArrowUp / ArrowDown) ──────────
  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return;

      // Don't hijack keys when the user is typing in an input/select/textarea
      const tag = (e.target as HTMLElement).tagName;
      if (tag === 'INPUT' || tag === 'SELECT' || tag === 'TEXTAREA') return;

      e.preventDefault();

      const currentIndex = sectionIds.indexOf(activeSection);
      if (currentIndex === -1) return;

      let nextIndex: number;
      if (e.key === 'ArrowDown') {
        nextIndex = Math.min(currentIndex + 1, sectionIds.length - 1);
      } else {
        nextIndex = Math.max(currentIndex - 1, 0);
      }

      if (nextIndex !== currentIndex) {
        scrollToSection(sectionIds[nextIndex]);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeSection, scrollToSection]);

  // ─── Render ───────────────────────────────────────────────────────────
  return (
    <div dir="rtl" className="font-vazir bg-slate-50 relative overflow-hidden">
      {/* Ambient color blobs for glass refraction */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <div className="absolute -top-20 right-20 h-96 w-96 rounded-full bg-purple-300/40 mix-blend-multiply blur-3xl animate-blob" />
        <div className="absolute top-40 -left-20 h-96 w-96 rounded-full bg-indigo-300/40 mix-blend-multiply blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute top-[40rem] right-[30%] h-80 w-80 rounded-full bg-rose-300/30 mix-blend-multiply blur-3xl animate-blob animation-delay-4000" />
        <div className="absolute top-[70rem] left-10 h-80 w-80 rounded-full bg-amber-300/30 mix-blend-multiply blur-3xl animate-blob" />
        <div className="absolute top-[110rem] right-10 h-72 w-72 rounded-full bg-emerald-300/30 mix-blend-multiply blur-3xl animate-blob animation-delay-2000" />
        <div className="absolute top-[150rem] left-[20%] h-96 w-96 rounded-full bg-sky-300/30 mix-blend-multiply blur-3xl animate-blob animation-delay-4000" />
      </div>

      <Navbar activeSection={activeSection} onNavigate={scrollToSection} />

      {/* Spacer for fixed navbar */}
      <div className="h-16"></div>

      <div className="relative z-10">
        <HeroSection />
        <TheSpark />
        <IdeaMaturity />
        <ValueCreation />
        <BusinessModelCanvas />
        <MarketCustomer />
        <CompetitorAnalysis />
        <MarketingPlan />
        <RevenueModel />
        <IntermediationAnalysis />
        <InteractiveDemo />
        <Roadmap />
      </div>

      {/* Footer */}
      <footer className="bg-gradient-to-b from-gray-900 to-gray-950 py-10 text-center text-gray-400">
        <p className="text-sm">
          © {new Date().getFullYear()} ارزیابی کسب‌وکار — تمامی حقوق محفوظ است
        </p>
        <p className="mt-2 text-xs text-gray-500">
          ساخته شده با ❤️ برای آینده اقتصاد مولد ایران
        </p>
      </footer>
    </div>
  );
}
