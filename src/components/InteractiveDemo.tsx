import { useState, useRef, useEffect } from 'react';

interface ProjectOption {
  id: number;
  name: string;
  profitRate: number;
  label: string;
}

const projectOptions: ProjectOption[] = [
  { id: 1, name: 'احداث خط تولید لبنیات', profitRate: 25, label: 'احداث خط تولید لبنیات (سود پیش‌بینی‌شده: ۲۵٪)' },
  { id: 2, name: 'تکمیل مجتمع مسکونی مهر', profitRate: 30, label: 'تکمیل مجتمع مسکونی مهر (سود پیش‌بینی‌شده: ۳۰٪)' },
];

const SHARE_PRICE = 1_000_000;

function AnimatedNumber({ value, suffix }: { value: string; suffix?: string }) {
  const [isAnimating, setIsAnimating] = useState(false);
  const prevValue = useRef(value);

  useEffect(() => {
    if (prevValue.current !== value) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 300);
      prevValue.current = value;
      return () => clearTimeout(timer);
    }
  }, [value]);

  return (
    <span className={`inline-block transition-transform duration-300 ${isAnimating ? 'scale-105' : 'scale-100'}`}>
      {value}
      {suffix && <span className="mr-1 text-sm font-medium">{suffix}</span>}
    </span>
  );
}

export default function InteractiveDemo() {
  const [selectedProjectId, setSelectedProjectId] = useState<number>(1);
  const [investmentAmount, setInvestmentAmount] = useState<number>(5_000_000);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);

  const selectedProject = projectOptions.find((p) => p.id === selectedProjectId)!;
  const shares = Math.floor(investmentAmount / SHARE_PRICE);
  const annualProfit = investmentAmount * (selectedProject.profitRate / 100);
  const totalCapital = investmentAmount + annualProfit;

  const formatNumber = (num: number): string => {
    return num.toLocaleString('fa-IR');
  };

  const handleInvest = (): void => {
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <section
      id="demo"
      className="relative flex min-h-screen items-center"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-violet-100/80 px-4 py-1.5 text-sm font-medium text-violet-700 backdrop-blur-sm">
            بخش ۱۱
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            دموی تعاملی
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-500">
            ماشین‌حساب سرمایه‌گذاری — سود خود را قبل از سرمایه‌گذاری تخمین بزنید
          </p>
          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-violet-200"></div>
        </div>

        {/* Calculator Widget */}
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl glass-card shadow-premium-lg">
          <div className="grid gap-0 lg:grid-cols-2">
            {/* Right Column — Input Form */}
            <div className="border-l border-white/20 p-8 sm:p-10">
              <div className="mb-8 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-violet-100">
                  <svg className="h-5 w-5 text-violet-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 15.75V18m-7.5-6.75h.008v.008H8.25v-.008Zm0 2.25h.008v.008H8.25V13.5Zm0 2.25h.008v.008H8.25v-.008Zm0 2.25h.008v.008H8.25V18Zm2.498-6.75h.007v.008h-.007v-.008Zm0 2.25h.007v.008h-.007V13.5Zm0 2.25h.007v.008h-.007v-.008Zm0 2.25h.007v.008h-.007V18Zm2.504-6.75h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V13.5Zm0 2.25h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V18Zm2.498-6.75h.008v.008H18v-.008Zm0 2.25h.008v.008H18V13.5ZM9.75 9h4.5" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 0 0-3 3h15.75m-12.75-3h11.218c1.121 0 2.002-.882 2.002-2.003V7.5m-14.238 0c.51 0 .955.343 1.087.835l3.272 12.296a1.125 1.125 0 0 0 1.087.835h7.304" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">فرم سرمایه‌گذاری</h3>
              </div>

              {/* Project Select */}
              <div className="mb-6">
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  انتخاب پروژه
                </label>
                <select
                  value={selectedProjectId}
                  onChange={(e) => setSelectedProjectId(Number(e.target.value))}
                  className="w-full appearance-none rounded-xl border border-white/40 bg-white/40 px-4 py-3.5 text-right text-gray-900 shadow-sm backdrop-blur-md transition-all duration-200 focus:border-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-100"
                >
                  {projectOptions.map((project) => (
                    <option key={project.id} value={project.id}>
                      {project.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Investment Amount */}
              <div className="mb-6">
                <label className="mb-2 block text-sm font-semibold text-gray-700">
                  مبلغ سرمایه‌گذاری (تومان)
                </label>
                <input
                  type="number"
                  value={investmentAmount}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    if (val >= 0) setInvestmentAmount(val);
                  }}
                  min={0}
                  step={1000000}
                  className="w-full rounded-xl border border-white/40 bg-white/40 px-4 py-3.5 text-right text-gray-900 shadow-sm backdrop-blur-md transition-all duration-200 focus:border-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-100"
                />
                <div className="mt-3 flex flex-wrap gap-2">
                  {[1_000_000, 5_000_000, 10_000_000, 50_000_000].map((amount) => (
                    <button
                      key={amount}
                      onClick={() => setInvestmentAmount(amount)}
                      className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-all duration-200 ${
                        investmentAmount === amount
                          ? 'bg-violet-100 text-violet-700 shadow-sm'
                          : 'bg-gray-100/80 text-gray-600 backdrop-blur-sm hover:bg-gray-200 hover:shadow-sm'
                      }`}
                    >
                      {formatNumber(amount)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Invest Button */}
              <button
                onClick={handleInvest}
                className={`mt-4 w-full rounded-xl py-4 text-base font-bold text-white shadow-lg transition-all duration-300 ${
                  isSubmitted
                    ? 'bg-green-500 shadow-green-500/25'
                    : 'bg-violet-600 shadow-violet-500/25 hover:-translate-y-0.5 hover:bg-violet-700 hover:shadow-xl hover:shadow-violet-500/40 active:scale-[0.98]'
                }`}
              >
                {isSubmitted ? '✓ با موفقیت ثبت شد!' : 'ثبت‌نام و سرمایه‌گذاری'}
              </button>
            </div>

            {/* Left Column — Dynamic Dashboard */}
            <div className="bg-white/30 backdrop-blur-xl p-8 sm:p-10 border-l border-white/20">
              <div className="mb-8 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/50 shadow-sm backdrop-blur-sm">
                  <svg className="h-5 w-5 text-violet-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
                  </svg>
                </div>
                <h3 className="text-xl font-bold text-gray-900">نتایج محاسبه</h3>
              </div>

              {/* Stat Cards */}
              <div className="space-y-4">
                {/* Number of Shares */}
                <div className="glass-card rounded-2xl p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-premium">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">تعداد سهام</p>
                      <p className="mt-1 text-3xl font-extrabold text-gray-900">
                        <AnimatedNumber
                          value={formatNumber(shares)}
                          suffix=" سهم"
                        />
                      </p>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100">
                      <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25a2.25 2.25 0 0 1-2.25-2.25v-2.25Z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Annual Profit */}
                <div className="glass-card rounded-2xl p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-premium">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">سود سالانه تقریبی</p>
                      <p className="mt-1 text-3xl font-extrabold text-green-600">
                        <AnimatedNumber
                          value={formatNumber(annualProfit)}
                          suffix=" تومان"
                        />
                      </p>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100">
                      <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Total Capital */}
                <div className="glass-card rounded-2xl border-2 border-violet-200/50 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-premium-lg">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-500">کل سرمایه در پایان سال</p>
                      <p className="mt-1 text-3xl font-extrabold text-violet-600">
                        <AnimatedNumber
                          value={formatNumber(totalCapital)}
                          suffix=" تومان"
                        />
                      </p>
                    </div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100">
                      <svg className="h-6 w-6 text-violet-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                      </svg>
                    </div>
                  </div>
                </div>

                {/* Profit rate badge */}
                <div className="flex items-center justify-center gap-2 pt-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-violet-100/80 px-4 py-1.5 text-xs font-medium text-violet-700 backdrop-blur-sm">
                    <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-violet-400"></span>
                    نرخ سود: {selectedProject.profitRate}٪ — {selectedProject.name}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
