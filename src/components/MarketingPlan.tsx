export default function MarketingPlan() {
  const steps = [
    {
      step: 1,
      title: 'آگاهی',
      titleEn: 'Awareness',
      description: 'کمپین‌های دیجیتال و سئو برای معرفی حفظ ارزش پول.',
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
        </svg>
      ),
      color: 'bg-blue-50/80',
      iconColor: 'text-blue-600',
      dotColor: 'bg-blue-500',
    },
    {
      step: 2,
      title: 'علاقه‌مندی',
      titleEn: 'Interest',
      description: 'تولید محتوای آموزشی درباره مزایای اقتصاد مولد.',
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
        </svg>
      ),
      color: 'bg-purple-50/80',
      iconColor: 'text-purple-600',
      dotColor: 'bg-purple-500',
    },
    {
      step: 3,
      title: 'ارزیابی',
      titleEn: 'Evaluation',
      description: 'نمایش شفاف پروژه‌های موفق و سودهای پرداختی در سایت.',
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Z" />
        </svg>
      ),
      color: 'bg-emerald-50/80',
      iconColor: 'text-emerald-600',
      dotColor: 'bg-emerald-500',
    },
    {
      step: 4,
      title: 'سرمایه‌گذاری',
      titleEn: 'Action',
      description: 'ثبت‌نام آسان و خرید اولین سهم با مبالغ خرد.',
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z" />
        </svg>
      ),
      color: 'bg-amber-50/80',
      iconColor: 'text-amber-600',
      dotColor: 'bg-amber-500',
    },
    {
      step: 5,
      title: 'معرفی',
      titleEn: 'Referral',
      description: 'سیستم پاداش‌دهی برای دعوت از دوستان.',
      icon: (
        <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
        </svg>
      ),
      color: 'bg-rose-50/80',
      iconColor: 'text-rose-600',
      dotColor: 'bg-rose-500',
    },
  ];

  return (
    <section
      id="marketing"
      className="relative flex min-h-screen items-center"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-pink-100/80 px-4 py-1.5 text-sm font-medium text-pink-700 backdrop-blur-sm">
            بخش ۸
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            طرح بازاریابی
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-500">
            قیف بازاریابی ۵ مرحله‌ای برای جذب و نگهداری کاربران
          </p>
          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-pink-200"></div>
        </div>

        {/* Funnel */}
        <div className="mx-auto max-w-3xl space-y-4">
          {steps.map((item, index) => {
            const widthPercent = 100 - index * 8;
            return (
              <div
                key={index}
                className="mx-auto transition-all duration-300"
                style={{ width: `${widthPercent}%` }}
              >
                <div className={`group flex items-start gap-5 rounded-2xl glass-card ${item.color} p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-premium`}>
                  <div className="flex flex-col items-center gap-1">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-xl bg-white/50 shadow-sm backdrop-blur-sm ${item.iconColor}`}>
                      {item.icon}
                    </div>
                    <span className="text-xs font-bold text-gray-400">
                      مرحله {item.step}
                    </span>
                  </div>
                  <div className="flex-1 text-right">
                    <h4 className="mb-1 text-lg font-bold text-gray-900">
                      {item.title}
                      <span className="mr-2 text-sm font-normal text-gray-400">
                        ({item.titleEn})
                      </span>
                    </h4>
                    <p className="text-sm leading-relaxed text-gray-600">
                      {item.description}
                    </p>
                  </div>
                  {index < steps.length - 1 && (
                    <div className="hidden self-center sm:block">
                      <svg className="h-5 w-5 text-gray-300" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                      </svg>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
