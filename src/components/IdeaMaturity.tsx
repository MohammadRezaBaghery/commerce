import { useState } from 'react';

interface AccordionItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

function AccordionItem({ question, answer, isOpen, onToggle }: AccordionItemProps) {
  return (
    <div className="border-b border-white/20 last:border-b-0">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-5 text-right transition-colors hover:text-purple-600"
      >
        <span className="text-lg font-semibold text-gray-900">{question}</span>
        <svg
          className={`h-5 w-5 flex-shrink-0 text-gray-400 transition-transform duration-300 ${
            isOpen ? 'rotate-180' : ''
          }`}
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth="2"
          stroke="currentColor"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m19.5 8.25-7.5 7.5-7.5-7.5"
          />
        </svg>
      </button>
      <div
        className={`overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-40 pb-5 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <p className="pr-0 text-gray-600 leading-relaxed">{answer}</p>
      </div>
    </div>
  );
}

export default function IdeaMaturity() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const items = [
    {
      question: 'آیا مشتری منتظر این ایده است؟',
      answer:
        'بله، بورس پیچیده است و ملک/طلا سرمایه کلان می‌خواهد. این پلتفرم خلأ میان پس‌انداز خرد و سرمایه‌گذاری کلان را پر می‌کند.',
    },
    {
      question: 'نوع ایده چیست؟',
      answer:
        'ترکیبی و تطبیقی. ترکیب مدل جهانی سرمایه‌گذاری جمعی با مدل‌های سنتی (مشارکت و مضاربه).',
    },
    {
      question: 'مقیاس‌پذیری چقدر است؟',
      answer:
        'بسیار بالا؛ به دلیل دیجیتال بودن، از یک پروژه مسکونی تا نیروگاه‌های خورشیدی در کل کشور قابل گسترش است.',
    },
    {
      question: 'استراتژی چرخش (Pivot) در صورت شکست',
      answer:
        'تبدیل پلتفرم به تأمین مالی جمعی خیریه یا پیش‌فروش محصولات با تخفیف.',
    },
  ];

  return (
    <section
      id="maturity"
      className="relative flex min-h-screen items-center"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-indigo-100/80 px-4 py-1.5 text-sm font-medium text-indigo-700 backdrop-blur-sm">
            بخش ۳
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            بلوغ ایده
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-500">
            تحلیل جامع بلوغ ایده کسب‌وکار از زوایای مختلف
          </p>
          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-indigo-200"></div>
        </div>

        <div className="mx-auto max-w-3xl">
          <div className="grid gap-8 lg:grid-cols-2">
            {/* Accordion */}
            <div className="glass-card rounded-2xl p-6 sm:p-8">
              {items.map((item, index) => (
                <AccordionItem
                  key={index}
                  question={item.question}
                  answer={item.answer}
                  isOpen={openIndex === index}
                  onToggle={() =>
                    setOpenIndex(openIndex === index ? null : index)
                  }
                />
              ))}
            </div>

            {/* Summary card */}
            <div className="flex flex-col gap-6">
              <div className="glass-card rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-premium-lg">
                <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100">
                  <svg
                    className="h-7 w-7 text-purple-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3.75 3v11.25A2.25 2.25 0 0 0 6 16.5h2.25M3.75 3h-1.5m1.5 0h16.5m0 0h1.5m-1.5 0v11.25A2.25 2.25 0 0 1 18 16.5h-2.25m-7.5 0h7.5m-7.5 0-1 3m8.5-3 1 3m0 0 .5 1.5m-.5-1.5h-9.5m0 0-.5 1.5M9 11.25v1.5M12 9v3.75m3-6v6"
                    />
                  </svg>
                </div>
                <h3 className="mb-2 text-lg font-bold text-gray-900">
                  ارزیابی کلی بلوغ
                </h3>
                <p className="mb-4 text-sm leading-relaxed text-gray-600">
                  ایده از نظر تقاضای بازار، مقیاس‌پذیری و انعطاف‌پذیری در سطح
                  بالایی قرار دارد.
                </p>
                <div className="flex items-center gap-3">
                  <div className="h-3 flex-1 overflow-hidden rounded-full bg-purple-100">
                    <div className="h-full w-[85%] rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 transition-all duration-1000"></div>
                  </div>
                  <span className="text-sm font-bold text-purple-700">۸۵٪</span>
                </div>
              </div>

              {/* Key metrics */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'تقاضای بازار', status: '✓', color: 'text-green-600' },
                  { label: 'مقیاس‌پذیری', status: '✓', color: 'text-green-600' },
                  { label: 'مدل درآمدی', status: '✓', color: 'text-green-600' },
                  { label: 'چرخش احتمالی', status: '◐', color: 'text-amber-500' },
                ].map((metric, i) => (
                  <div
                    key={i}
                    className="glass-card rounded-xl p-4 text-center transition-all duration-300 hover:-translate-y-0.5"
                  >
                    <p className={`text-2xl font-bold ${metric.color}`}>{metric.status}</p>
                    <p className="mt-1 text-sm font-medium text-gray-700">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
