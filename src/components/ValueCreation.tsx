export default function ValueCreation() {
  const values = [
    {
      icon: (
        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5h3m-6.75 2.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-15a2.25 2.25 0 0 0-2.25-2.25H6.75A2.25 2.25 0 0 0 4.5 4.5v15a2.25 2.25 0 0 0 2.25 2.25Z" />
        </svg>
      ),
      title: 'ارزش بکارگیری',
      description: 'مدیریت آنلاین سبد دارایی (برای مردم) و دسترسی سریع به منابع مالی (برای پیمانکار).',
      color: 'purple',
    },
    {
      icon: (
        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M7.5 21 3 16.5m0 0L7.5 12M3 16.5h13.5m0-13.5L21 7.5m0 0L16.5 12M21 7.5H7.5" />
        </svg>
      ),
      title: 'ارزش مبادله‌ای',
      description: 'تبدیل نقدینگی خرد به سهام دارایی‌های فیزیکی با قابلیت خرید و فروش.',
      color: 'blue',
    },
    {
      icon: (
        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 0 0 8.716-6.747M12 21a9.004 9.004 0 0 1-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 0 1 7.843 4.582M12 3a8.997 8.997 0 0 0-7.843 4.582m15.686 0A11.953 11.953 0 0 1 12 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0 1 21 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0 1 12 16.5a17.92 17.92 0 0 1-8.716-2.247m0 0A8.966 8.966 0 0 1 3 12c0-1.264.26-2.467.729-3.559" />
        </svg>
      ),
      title: 'ارزش استراتژیک',
      description: 'شبکه‌سازی عظیم برای تامین مالی پروژه‌های ملی بدون نیاز به بودجه دولتی.',
      color: 'indigo',
    },
    {
      icon: (
        <svg className="h-7 w-7" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z" />
        </svg>
      ),
      title: 'ارزش برای مردم',
      description: 'دسترسی به بازارهای ممنوعه (مثل مالکیت بخشی از یک کارخانه با ۵ میلیون تومان).',
      color: 'emerald',
    },
  ];

  const colorClasses: Record<string, { bg: string; icon: string; ring: string }> = {
    purple: { bg: 'bg-purple-50/80', icon: 'text-purple-600', ring: 'ring-purple-100' },
    blue: { bg: 'bg-blue-50/80', icon: 'text-blue-600', ring: 'ring-blue-100' },
    indigo: { bg: 'bg-indigo-50/80', icon: 'text-indigo-600', ring: 'ring-indigo-100' },
    emerald: { bg: 'bg-emerald-50/80', icon: 'text-emerald-600', ring: 'ring-emerald-100' },
  };

  return (
    <section
      id="value"
      className="relative flex min-h-screen items-center"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-emerald-100/80 px-4 py-1.5 text-sm font-medium text-emerald-700 backdrop-blur-sm">
            بخش ۴
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            تحلیل ارزش‌آفرینی
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-500">
            ارزش‌های چهارگانه‌ای که این پلتفرم برای ذینفعان ایجاد می‌کند
          </p>
          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-emerald-200"></div>
        </div>

        {/* 4-column grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((item, index) => {
            const colors = colorClasses[item.color];
            return (
              <div
                key={index}
                className="glass-card group rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-premium-lg"
              >
                <div
                  className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${colors.bg} ring-1 ${colors.ring} ${colors.icon} transition-transform duration-300 group-hover:scale-110`}
                >
                  {item.icon}
                </div>
                <h3 className="mb-3 text-lg font-bold text-gray-900">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-gray-600">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
