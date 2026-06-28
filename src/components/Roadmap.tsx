export default function Roadmap() {
  const phases = [
    {
      phase: 'فاز ۱',
      title: 'MVP - نسخه فعلی',
      description: 'پیاده‌سازی لندینگ پیج، تحلیل‌ها و دموی ماشین‌حساب سرمایه‌گذاری خرد.',
      status: 'completed',
      color: 'bg-green-500',
      ringColor: 'ring-green-100',
      bgColor: 'bg-green-50/80',
      borderColor: 'border-green-200/50',
    },
    {
      phase: 'فاز ۲',
      title: 'برنامه سه‌ماهه',
      description: 'اضافه کردن احراز هویت آنلاین (KYC) کاربران، اتصال به درگاه پرداخت بانکی و ایجاد داشبورد کاربری واقعی.',
      status: 'in-progress',
      color: 'bg-amber-500',
      ringColor: 'ring-amber-100',
      bgColor: 'bg-amber-50/80',
      borderColor: 'border-amber-200/50',
    },
    {
      phase: 'فاز ۳',
      title: 'برنامه شش‌ماهه',
      description: 'راه‌اندازی بازار ثانویه برای خرید و فروش سهام بین کاربران، انتشار اپلیکیشن موبایل، و عقد قرارداد با بیمه برای کاهش ریسک.',
      status: 'planned',
      color: 'bg-blue-500',
      ringColor: 'ring-blue-100',
      bgColor: 'bg-blue-50/80',
      borderColor: 'border-blue-200/50',
    },
  ];

  return (
    <section
      id="roadmap"
      className="relative flex min-h-screen items-center"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-slate-200/80 px-4 py-1.5 text-sm font-medium text-slate-700 backdrop-blur-sm">
            بخش ۱۲
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            نقشه راه توسعه
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-500">
            مراحل توسعه پلتفرم از MVP تا محصول کامل
          </p>
          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-slate-300"></div>
        </div>

        {/* Timeline */}
        <div className="mx-auto max-w-3xl">
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute right-6 top-0 h-full w-0.5 bg-gradient-to-b from-green-300 via-amber-300 to-blue-300 sm:right-8"></div>

            <div className="space-y-12">
              {phases.map((item, index) => (
                <div key={index} className="relative flex gap-6 sm:gap-8">
                  {/* Dot */}
                  <div className="relative z-10 flex-shrink-0">
                    <div
                      className={`flex h-12 w-12 items-center justify-center rounded-full ${item.color} text-white shadow-lg ring-4 ${item.ringColor} sm:h-16 sm:w-16 transition-transform duration-300 hover:scale-110`}
                    >
                      {item.status === 'completed' ? (
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="2.5" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                        </svg>
                      ) : item.status === 'in-progress' ? (
                        <svg className="h-6 w-6 animate-pulse" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.992 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182" />
                        </svg>
                      ) : (
                        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                        </svg>
                      )}
                    </div>
                  </div>

                  {/* Content */}
                  <div
                    className={`flex-1 rounded-2xl border glass-card ${item.bgColor} ${item.borderColor} p-6 sm:p-8 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-premium-lg`}
                  >
                    <div className="mb-2 flex items-center gap-3">
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-bold text-white ${item.color}`}
                      >
                        {item.phase}
                      </span>
                      {item.status === 'completed' && (
                        <span className="text-xs font-medium text-green-600">✓ تکمیل شده</span>
                      )}
                      {item.status === 'in-progress' && (
                        <span className="text-xs font-medium text-amber-600">◉ در حال انجام</span>
                      )}
                      {item.status === 'planned' && (
                        <span className="text-xs font-medium text-blue-600">◎ برنامه‌ریزی شده</span>
                      )}
                    </div>
                    <h3 className="mb-3 text-xl font-bold text-gray-900">{item.title}</h3>
                    <p className="leading-relaxed text-gray-600">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
