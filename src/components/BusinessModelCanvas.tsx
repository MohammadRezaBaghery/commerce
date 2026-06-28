export default function BusinessModelCanvas() {
  const blocks = [
    {
      key: 'partners',
      title: 'شرکای کلیدی',
      content: 'بانک‌ها (برای درگاه و ضمانت‌نامه)، شرکت‌های بیمه، سازمان‌های رگولاتوری.',
      color: 'bg-sky-50/80',
      borderColor: 'border-sky-200/50',
    },
    {
      key: 'activities',
      title: 'فعالیت‌های کلیدی',
      content: 'توسعه و نگهداری پلتفرم، ارزیابی ریسک پروژه‌ها، بازاریابی.',
      color: 'bg-violet-50/80',
      borderColor: 'border-violet-200/50',
    },
    {
      key: 'resources',
      title: 'منابع کلیدی',
      content: 'زیرساخت نرم‌افزاری امن (Smart Contracts)، تیم حقوقی و اعتبارسنجی.',
      color: 'bg-rose-50/80',
      borderColor: 'border-rose-200/50',
    },
    {
      key: 'value',
      title: 'ارزش پیشنهادی',
      content: 'حفظ ارزش پول در برابر تورم برای مردم، تامین مالی سریع و بدون بروکراسی برای پیمانکاران.',
      color: 'bg-amber-50/80',
      borderColor: 'border-amber-200/50',
    },
    {
      key: 'relationships',
      title: 'ارتباط با مشتری',
      content: 'پشتیبانی آنلاین، داشبورد شفافیت پیشرفت پروژه‌ها، شبکه‌سازی.',
      color: 'bg-teal-50/80',
      borderColor: 'border-teal-200/50',
    },
    {
      key: 'channels',
      title: 'کانال‌ها',
      content: 'پلتفرم تحت وب، شبکه‌های اجتماعی، کمپین‌های دیجیتال.',
      color: 'bg-indigo-50/80',
      borderColor: 'border-indigo-200/50',
    },
    {
      key: 'customers',
      title: 'بخش مشتریان',
      content: 'سرمایه‌گذاران خرد (عامه مردم)، پیمانکاران و صاحبان پروژه‌های کلان.',
      color: 'bg-emerald-50/80',
      borderColor: 'border-emerald-200/50',
    },
    {
      key: 'costs',
      title: 'ساختار هزینه',
      content: 'هزینه‌های توسعه زیرساخت و سرور، حقوق پرسنل متخصص، هزینه‌های بازاریابی.',
      color: 'bg-orange-50/80',
      borderColor: 'border-orange-200/50',
    },
    {
      key: 'revenue',
      title: 'جریان درآمدی',
      content: 'کارمزد از سود سرمایه‌گذاران، هزینه ثبت و ارزیابی پروژه از پیمانکاران.',
      color: 'bg-lime-50/80',
      borderColor: 'border-lime-200/50',
    },
  ];

  return (
    <section
      id="canvas"
      className="relative flex min-h-screen items-center"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-sky-100/80 px-4 py-1.5 text-sm font-medium text-sky-700 backdrop-blur-sm">
            بخش ۵
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            بوم مدل کسب‌وکار
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-500">
            Business Model Canvas — نمای کلی ۹ بلوک کلیدی مدل کسب‌وکار
          </p>
          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-sky-200"></div>
        </div>

        {/* BMC Grid */}
        <div className="mx-auto max-w-6xl">
          {/* Row 1 */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-9">
            <div className={`glass-card rounded-xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-premium lg:col-span-2`}>
              <h4 className="mb-2 text-sm font-bold text-gray-800">{blocks[0].title}</h4>
              <p className="text-sm leading-relaxed text-gray-600">{blocks[0].content}</p>
            </div>
            <div className="flex flex-col gap-3 lg:col-span-2">
              <div className={`glass-card flex-1 rounded-xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-premium`}>
                <h4 className="mb-2 text-sm font-bold text-gray-800">{blocks[1].title}</h4>
                <p className="text-sm leading-relaxed text-gray-600">{blocks[1].content}</p>
              </div>
              <div className={`glass-card flex-1 rounded-xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-premium`}>
                <h4 className="mb-2 text-sm font-bold text-gray-800">{blocks[2].title}</h4>
                <p className="text-sm leading-relaxed text-gray-600">{blocks[2].content}</p>
              </div>
            </div>
            <div className={`glass-card rounded-xl border-2 border-amber-200/50 p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-premium-lg lg:col-span-3 lg:row-span-2`}>
              <div className="mb-3 flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-amber-200">
                  <svg className="h-4 w-4 text-amber-700" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904 9 18.75l-.813-2.846a4.5 4.5 0 0 0-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 0 0 3.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 0 0 3.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 0 0-3.09 3.09ZM18.259 8.715 18 9.75l-.259-1.035a3.375 3.375 0 0 0-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 0 0 2.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 0 0 2.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 0 0-2.455 2.456Z" />
                  </svg>
                </div>
                <h4 className="text-base font-bold text-gray-900">{blocks[3].title}</h4>
              </div>
              <p className="text-sm leading-relaxed text-gray-700">{blocks[3].content}</p>
            </div>
            <div className={`glass-card rounded-xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-premium lg:col-span-2`}>
              <h4 className="mb-2 text-sm font-bold text-gray-800">{blocks[4].title}</h4>
              <p className="text-sm leading-relaxed text-gray-600">{blocks[4].content}</p>
            </div>
            <div className={`glass-card rounded-xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-premium lg:col-span-2`}>
              <h4 className="mb-2 text-sm font-bold text-gray-800">{blocks[5].title}</h4>
              <p className="text-sm leading-relaxed text-gray-600">{blocks[5].content}</p>
            </div>
          </div>

          {/* Row 2 */}
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-9">
            <div className="hidden lg:block lg:col-span-2" />
            <div className={`glass-card rounded-xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-premium sm:col-span-2 lg:col-span-7`}>
              <h4 className="mb-2 text-sm font-bold text-gray-800">{blocks[6].title}</h4>
              <p className="text-sm leading-relaxed text-gray-600">{blocks[6].content}</p>
            </div>
          </div>

          {/* Row 3 */}
          <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-9">
            <div className={`glass-card rounded-xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-premium sm:col-span-1 lg:col-span-4`}>
              <h4 className="mb-2 text-sm font-bold text-gray-800">{blocks[7].title}</h4>
              <p className="text-sm leading-relaxed text-gray-600">{blocks[7].content}</p>
            </div>
            <div className={`glass-card rounded-xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-premium sm:col-span-1 lg:col-span-5`}>
              <h4 className="mb-2 text-sm font-bold text-gray-800">{blocks[8].title}</h4>
              <p className="text-sm leading-relaxed text-gray-600">{blocks[8].content}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
