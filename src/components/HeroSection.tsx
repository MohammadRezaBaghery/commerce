import { useState, useEffect } from 'react';

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToDemo = (): void => {
    const element = document.getElementById('demo');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="landing"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Subtle background pattern */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div
          className="h-full w-full"
          style={{
            backgroundImage:
              'radial-gradient(circle at 1px 1px, gray 1px, transparent 0)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Decorative gradient orbs */}
      <div className="absolute -top-40 -left-40 h-96 w-96 rounded-full bg-purple-100/30 blur-3xl" />
      <div className="absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-indigo-100/20 blur-3xl" />

      <div className="relative mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Right column — Text content (appears first in RTL) */}
          <div
            className={`space-y-8 text-right transition-all duration-1000 ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-8 opacity-0'
            }`}
          >
            {/* Problem badge */}
            <span className="inline-flex items-center gap-2 rounded-full border border-red-200/50 bg-red-50/80 px-4 py-1.5 text-sm font-medium text-red-600 backdrop-blur-sm">
              <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-red-400" />
              مشکل: تورم و بروکراسی بانکی
            </span>

            {/* Title */}
            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-gray-900 sm:text-5xl lg:text-6xl">
              پلتفرم سرمایه‌گذاری جمعی{' '}
              <span className="bg-gradient-to-l from-purple-600 to-indigo-600 bg-clip-text text-transparent">
                مولد
              </span>
            </h1>

            {/* Value Proposition */}
            <p className="max-w-xl text-lg leading-relaxed text-gray-600 sm:text-xl">
              نقدینگی‌های خرد شما، موتور محرک پروژه‌های کلان. ارزش پولتان را با
              سرمایه‌گذاری در اقتصاد واقعی حفظ کنید.
            </p>

            {/* Problem & Solution cards */}
            <div className="grid gap-4 sm:grid-cols-2">
              {/* Problem */}
              <div className="glass-card rounded-xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-premium">
                <div className="mb-3 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-red-100">
                    <svg
                      className="h-4 w-4 text-red-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-sm font-semibold text-red-700">
                    مشکل
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-red-600/80">
                  تورم فزاینده، ارزش پس‌اندازهای خرد را می‌بلعد و از طرفی،
                  کارآفرینان درگیر بروکراسی پیچیده بانکی هستند.
                </p>
              </div>

              {/* Solution */}
              <div className="glass-card rounded-xl p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-premium">
                <div className="mb-3 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-green-100">
                    <svg
                      className="h-4 w-4 text-green-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-sm font-semibold text-green-700">
                    راه‌حل ما
                  </h3>
                </div>
                <p className="text-sm leading-relaxed text-green-600/80">
                  ما پروژه‌های بزرگ (مثل احداث خطوط تولید) را به قطعات کوچک
                  سهام (مثلاً ۱ میلیون تومانی) تبدیل می‌کنیم تا با چند کلیک،
                  شریک سود واقعی شوید.
                </p>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={scrollToDemo}
                className="inline-flex items-center gap-2 rounded-xl bg-purple-600 px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-purple-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-purple-700 hover:shadow-xl hover:shadow-purple-500/40 active:scale-[0.98]"
              >
                مشاهده دمو
                <svg
                  className="h-5 w-5 rotate-180"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.75 19.5 8.25 12l7.5-7.5"
                  />
                </svg>
              </button>
              <button className="inline-flex items-center gap-2 rounded-xl border-2 border-purple-200/60 bg-white/40 px-7 py-3.5 text-base font-semibold text-purple-700 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-purple-300 hover:bg-white/50 active:scale-[0.98]">
                شروع سرمایه‌گذاری
              </button>
            </div>

            {/* Trust badge */}
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <svg
                className="h-5 w-5 text-green-500"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z"
                />
              </svg>
              <span>
                امنیت بالا: احراز هویت و قراردادهای هوشمند کاملاً آنلاین.
              </span>
            </div>
          </div>

          {/* Left column — Visual placeholder (appears second in RTL) */}
          <div
            className={`flex items-center justify-center transition-all delay-300 duration-1000 ${
              isVisible
                ? 'translate-y-0 opacity-100'
                : 'translate-y-12 opacity-0'
            }`}
          >
            <div className="relative w-full max-w-lg">
              {/* Main visual card */}
              <div className="glass-card rounded-3xl p-8 shadow-premium-lg">
                {/* Chart placeholder */}
                <div className="mb-6 flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-400">سودآوری پروژه‌ها</p>
                    <p className="text-2xl font-bold text-gray-900">
                      ۲۳.۵٪
                      <span className="mr-1 text-sm font-medium text-green-500">
                        ↑ میانگین
                      </span>
                    </p>
                  </div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100">
                    <svg
                      className="h-6 w-6 text-purple-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="1.5"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941"
                      />
                    </svg>
                  </div>
                </div>

                {/* Mini bar chart placeholder */}
                <div className="flex items-end gap-3 rounded-xl bg-white/50 p-4 backdrop-blur-sm">
                  {[40, 65, 45, 80, 55, 90, 70].map((height, i) => (
                    <div
                      key={i}
                      className="flex-1 rounded-t-md bg-gradient-to-t from-purple-400 to-indigo-400 transition-all duration-500 hover:from-purple-500 hover:to-indigo-500"
                      style={{ height: `${height}%` }}
                    />
                  ))}
                </div>

                {/* Stats row */}
                <div className="mt-6 grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-lg font-bold text-gray-900">۱,۲۰۰+</p>
                    <p className="text-xs text-gray-400">سرمایه‌گذار</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-900">۴۵+</p>
                    <p className="text-xs text-gray-400">پروژه فعال</p>
                  </div>
                  <div>
                    <p className="text-lg font-bold text-gray-900">۹۸٪</p>
                    <p className="text-xs text-gray-400">رضایت‌مندی</p>
                  </div>
                </div>
              </div>

              {/* Floating decorative card */}
              <div className="glass-card absolute -bottom-4 -left-4 rounded-2xl p-4 shadow-premium-lg">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100">
                    <svg
                      className="h-5 w-5 text-green-600"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth="2"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                      />
                    </svg>
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">
                      +۱۸.۵٪
                    </p>
                    <p className="text-xs text-gray-400">بازدهی این ماه</p>
                  </div>
                </div>
              </div>

              {/* Top-right floating badge */}
              <div className="absolute -right-2 -top-2 rounded-xl border border-purple-200/50 bg-purple-50/90 px-3 py-1.5 shadow-lg backdrop-blur-sm">
                <span className="text-xs font-medium text-purple-700">
                  ✦ آنلاین و شفاف
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
