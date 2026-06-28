import { useState, useEffect } from 'react';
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

interface SectionData {
  id: string;
  title: string;
}

const sections: SectionData[] = [
  { id: 'landing', title: 'صفحه اصلی' },
  { id: 'spark', title: 'جرقه اولیه' },
  { id: 'maturity', title: 'بلوغ ایده' },
  { id: 'value', title: 'تحلیل ارزش‌آفرینی' },
  { id: 'canvas', title: 'بوم کسب‌وکار' },
  { id: 'market', title: 'تحلیل بازار و مشتری' },
  { id: 'competitors', title: 'تحلیل رقبا' },
  { id: 'marketing', title: 'طرح بازاریابی' },
  { id: 'revenue', title: 'مدل درآمدی' },
  { id: 'intermediation', title: 'تحلیل واسطه‌گری' },
  { id: 'demo', title: 'دموی تعاملی' },
  { id: 'roadmap', title: 'نقشه راه توسعه' },
];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('landing');

  useEffect(() => {
    const observerOptions: IntersectionObserverInit = {
      root: null,
      rootMargin: '-20% 0px -60% 0px',
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          setActiveSection(entry.target.id);
        }
      });
    }, observerOptions);

    sections.forEach((section) => {
      const element = document.getElementById(section.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, []);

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

      <Navbar activeSection={activeSection} />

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
