export default function CompetitorAnalysis() {
  const competitors = [
    {
      name: 'سیستم بانکی',
      type: 'سپرده‌گذاری',
      strengths: 'امنیت بالا',
      weaknesses: 'سود بسیار کمتر از تورم',
      isOurs: false,
    },
    {
      name: 'بازار طلا و ارز',
      type: 'خرید فیزیکی',
      strengths: 'نقدشوندگی سریع',
      weaknesses: 'ریسک سرقت، حباب قیمتی',
      isOurs: false,
    },
    {
      name: 'مشارکت سنتی',
      type: 'سرمایه‌گذاری آفلاین',
      strengths: 'سود بالا',
      weaknesses: 'نیاز به سرمایه کلان، ریسک کلاهبرداری',
      isOurs: false,
    },
    {
      name: 'پلتفرم ما',
      type: 'سرمایه‌گذاری جمعی دیجیتال',
      strengths: 'شروع با سرمایه خرد، شفافیت، سود مولد',
      weaknesses: 'نیاز به اعتمادسازی اولیه در بازار',
      isOurs: true,
    },
  ];

  return (
    <section
      id="competitors"
      className="relative flex min-h-screen items-center"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-orange-100/80 px-4 py-1.5 text-sm font-medium text-orange-700 backdrop-blur-sm">
            بخش ۷
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            تحلیل صنعت و رقبا
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-500">
            مقایسه پلتفرم ما با گزینه‌های جایگزین موجود در بازار
          </p>
          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-orange-200"></div>
        </div>

        {/* Desktop table */}
        <div className="mx-auto max-w-5xl overflow-hidden rounded-2xl glass-card shadow-premium">
          {/* Table header */}
          <div className="hidden grid-cols-4 gap-0 bg-gray-900/95 backdrop-blur-sm text-white md:grid">
            <div className="border-l border-gray-700 px-6 py-4 text-right text-sm font-semibold">
              نام جایگزین
            </div>
            <div className="border-l border-gray-700 px-6 py-4 text-right text-sm font-semibold">
              نوع خدمت
            </div>
            <div className="border-l border-gray-700 px-6 py-4 text-right text-sm font-semibold">
              نقاط قوت
            </div>
            <div className="px-6 py-4 text-right text-sm font-semibold">
              نقاط ضعف
            </div>
          </div>

          {/* Table rows */}
          {competitors.map((item, index) => (
            <div
              key={index}
              className={`grid grid-cols-1 gap-2 border-b border-white/20 last:border-b-0 backdrop-blur-sm md:grid-cols-4 md:gap-0 transition-all duration-300 hover:-translate-y-0.5 ${
                item.isOurs
                  ? 'bg-purple-50/40 ring-2 ring-purple-200/50'
                  : index % 2 === 0
                    ? 'bg-white/30'
                    : 'bg-slate-50/30'
              }`}
            >
              <div className="border-l border-gray-100/50 px-6 py-5 text-right">
                <span className="md:hidden text-xs font-medium text-gray-400">نام: </span>
                <span className={`font-bold ${item.isOurs ? 'text-purple-700' : 'text-gray-900'}`}>
                  {item.name}
                  {item.isOurs && (
                    <span className="mr-2 inline-block rounded-full bg-purple-200/80 px-2 py-0.5 text-xs text-purple-800 backdrop-blur-sm">
                      ✦ پیشنهاد ما
                    </span>
                  )}
                </span>
              </div>
              <div className="border-l border-gray-100/50 px-6 py-5 text-right">
                <span className="md:hidden text-xs font-medium text-gray-400">نوع خدمت: </span>
                <span className={`text-sm ${item.isOurs ? 'font-medium text-purple-600' : 'text-gray-600'}`}>
                  {item.type}
                </span>
              </div>
              <div className="border-l border-gray-100/50 px-6 py-5 text-right">
                <span className="md:hidden text-xs font-medium text-gray-400">نقاط قوت: </span>
                <span className={`text-sm ${item.isOurs ? 'font-medium text-green-700' : 'text-green-600'}`}>
                  {item.strengths}
                </span>
              </div>
              <div className="px-6 py-5 text-right">
                <span className="md:hidden text-xs font-medium text-gray-400">نقاط ضعف: </span>
                <span className={`text-sm ${item.isOurs ? 'font-medium text-amber-700' : 'text-red-500'}`}>
                  {item.weaknesses}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
