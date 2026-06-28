import { useState, useEffect } from 'react';

interface SectionData {
  id: string;
  title: string;
  subtitle: string;
}

const sections: SectionData[] = [
  { id: 'landing', title: 'صفحه اصلی', subtitle: 'Landing Page' },
  { id: 'spark', title: 'جرقه اولیه', subtitle: 'The Spark' },
  { id: 'maturity', title: 'بلوغ ایده', subtitle: 'Idea Maturity' },
  { id: 'value', title: 'تحلیل ارزش‌آفرینی', subtitle: 'Value Creation' },
  { id: 'canvas', title: 'بوم کسب‌وکار', subtitle: 'Business Model Canvas' },
  { id: 'market', title: 'تحلیل بازار و مشتری', subtitle: 'Market & Customer' },
  { id: 'competitors', title: 'تحلیل رقبا', subtitle: 'Competitor Analysis' },
  { id: 'marketing', title: 'طرح بازاریابی', subtitle: 'Marketing Plan' },
  { id: 'revenue', title: 'مدل درآمدی', subtitle: 'Revenue Model' },
  { id: 'intermediation', title: 'تحلیل واسطه‌گری', subtitle: 'Intermediation' },
  { id: 'demo', title: 'دموی تعاملی', subtitle: 'Interactive Demo' },
  { id: 'roadmap', title: 'نقشه راه توسعه', subtitle: 'Development Roadmap' },
];

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = (): void => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string): void => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <nav
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/50 backdrop-blur-md shadow-lg shadow-slate-200/30 border-b border-white/20'
          : 'bg-white/30 backdrop-blur-md border-b border-white/10'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <div className="flex-shrink-0">
            <span className="bg-gradient-to-l from-purple-700 to-indigo-700 bg-clip-text text-xl font-extrabold tracking-tight text-transparent">
              ارزیابی کسب‌وکار
            </span>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex lg:flex-1 lg:ms-6 lg:overflow-x-auto scrollbar-hide">
            <div className="flex items-center gap-0.5 whitespace-nowrap">
              {sections.map((section) => (
                <button
                  key={section.id}
                  onClick={() => scrollToSection(section.id)}
                  className={`shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all duration-200 ${
                    activeSection === section.id
                      ? 'bg-purple-100/80 text-purple-700 shadow-sm backdrop-blur-sm'
                      : 'text-gray-600 hover:bg-gray-100/80 hover:text-gray-900'
                  }`}
                >
                  {section.title}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center rounded-md p-2 text-gray-600 hover:bg-gray-100/80 hover:text-gray-900 focus:outline-none"
              aria-label="باز کردن منو"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
              >
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <div className="glass-card border-t border-gray-200/50 lg:hidden">
          <div className="space-y-1 px-4 pb-4 pt-2">
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollToSection(section.id)}
                className={`block w-full rounded-lg px-3 py-2 text-right text-base font-medium transition-all duration-200 ${
                  activeSection === section.id
                    ? 'bg-purple-100/80 text-purple-700 backdrop-blur-sm'
                    : 'text-gray-600 hover:bg-gray-100/80 hover:text-gray-900'
                }`}
              >
                {section.title}
              </button>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
