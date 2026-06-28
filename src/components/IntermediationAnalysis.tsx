export default function IntermediationAnalysis() {
  return (
    <section
      id="intermediation"
      className="relative flex min-h-screen items-center"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-cyan-100/80 px-4 py-1.5 text-sm font-medium text-cyan-700 backdrop-blur-sm">
            بخش ۱۰
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            تحلیل واسطه‌گری
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-500">
            مقایسه روش سنتی با پلتفرم دیجیتال ما
          </p>
          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-cyan-200"></div>
        </div>

        {/* Two-column comparison */}
        <div className="mx-auto max-w-5xl grid gap-8 lg:grid-cols-2">
          {/* Traditional Method */}
          <div className="glass-card rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-premium-lg">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-100">
                <svg className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M18.364 18.364A9 9 0 0 0 5.636 5.636m12.728 12.728A9 9 0 0 1 5.636 5.636m12.728 12.728L5.636 5.636" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">روش سنتی</h3>
                <p className="text-sm text-red-500">حذف واسطه‌ها</p>
              </div>
            </div>

            <div className="space-y-3">
              {[
                { emoji: '🏦', title: 'بانک‌ها', desc: 'سودهای بالا و شرایط سخت' },
                { emoji: '🤝', title: 'دلالان', desc: 'کارمزدهای غیرشفاف' },
                { emoji: '📋', title: 'بروکراسی‌های پیچیده اداری', desc: 'زمان‌بر و پرهزینه' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 rounded-xl glass-card-dark p-4 transition-all duration-300 hover:-translate-y-0.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-red-100 text-lg">
                    {item.emoji}
                  </div>
                  <div className="flex-1 text-right">
                    <p className="font-semibold text-gray-800">{item.title}</p>
                    <p className="text-sm text-gray-500">{item.desc}</p>
                  </div>
                  <svg className="h-5 w-5 text-red-300 rotate-180" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m19.5 8.25-7.5 7.5-7.5-7.5" />
                  </svg>
                </div>
              ))}
            </div>
          </div>

          {/* Our Platform */}
          <div className="glass-card rounded-2xl border-2 border-purple-200/50 p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-premium-lg">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100">
                <svg className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 0 1-1.043 3.296 3.745 3.745 0 0 1-3.296 1.043A3.745 3.745 0 0 1 12 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 0 1-3.296-1.043 3.745 3.745 0 0 1-1.043-3.296A3.745 3.745 0 0 1 3 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 0 1 1.043-3.296 3.746 3.746 0 0 1 3.296-1.043A3.746 3.746 0 0 1 12 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 0 1 3.296 1.043 3.746 3.746 0 0 1 1.043 3.296A3.745 3.745 0 0 1 21 12Z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-purple-800">پلتفرم ما</h3>
                <p className="text-sm text-purple-500">واسطه دیجیتال</p>
              </div>
            </div>

            {/* Direct connection */}
            <div className="mb-6 rounded-xl glass-card p-6 text-center">
              <div className="mb-4 flex items-center justify-center gap-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-blue-100 text-2xl">
                  👨‍💼
                </div>
                <div className="flex flex-col items-center gap-1">
                  <div className="h-0.5 w-16 bg-purple-300"></div>
                  <span className="text-xs font-medium text-purple-600">اتصال مستقیم</span>
                  <div className="h-0.5 w-16 bg-purple-300"></div>
                </div>
                <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-amber-100 text-2xl">
                  🏗️
                </div>
              </div>
              <p className="text-sm font-medium text-purple-700">
                نقطه تماس واحد (Single Point of Contact)
              </p>
            </div>

            {/* Value of intermediation */}
            <h4 className="mb-3 text-sm font-bold text-gray-700">ارزش این واسطه‌گری:</h4>
            <div className="space-y-3">
              {[
                'تجمیع سرمایه‌های خرد (صرفه‌جویی مقیاس)',
                'کاهش تعداد قراردادها',
                'کاهش ریسک از طریق قراردادهای هوشمند (Smart Contracts) و اعتبارسنجی تخصصی',
              ].map((text, i) => (
                <div key={i} className="flex items-start gap-3 rounded-lg bg-purple-100/40 p-3 backdrop-blur-sm">
                  <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-purple-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                  </svg>
                  <p className="text-sm leading-relaxed text-gray-700">{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
