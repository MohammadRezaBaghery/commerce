export default function RevenueModel() {
  return (
    <section
      id="revenue"
      className="relative flex min-h-screen items-center"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-lime-100/80 px-4 py-1.5 text-sm font-medium text-lime-700 backdrop-blur-sm">
            بخش ۹
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            مدل درآمدی و ساختار هزینه
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-500">
            تحلیل جریان‌های درآمدی و هزینه‌های اصلی پلتفرم
          </p>
          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-lime-200"></div>
        </div>

        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-2">
          {/* Revenue Streams */}
          <div className="glass-card rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-premium-lg">
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-green-100">
                <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">جریان‌های درآمدی</h3>
                <p className="text-sm text-gray-500">Revenue Streams</p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { title: 'کارمزد موفقیت', desc: 'دریافت درصد کمی از سود خالص سرمایه‌گذاران پس از اتمام پروژه.' },
                { title: 'هزینه ثبت پروژه', desc: 'دریافت مبلغ ثابت از پیمانکاران برای ارزیابی و لیست کردن پروژه در پلتفرم.' },
              ].map((item, i) => (
                <div key={i} className="glass-card-dark rounded-xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-premium">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="inline-block h-2 w-2 rounded-full bg-green-400"></span>
                    <h4 className="font-semibold text-gray-800">{item.title}</h4>
                  </div>
                  <p className="text-sm leading-relaxed text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Cost Structure */}
          <div className="glass-card rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-premium-lg">
            <div className="mb-8 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/50 backdrop-blur-sm">
                <svg className="h-6 w-6 text-gray-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 0 0 2.25-2.25V6.75A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25v10.5A2.25 2.25 0 0 0 4.5 19.5Z" />
                </svg>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900">ساختار هزینه</h3>
                <p className="text-sm text-gray-500">Cost Structure</p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { title: 'توسعه زیرساخت و سرورها', desc: 'هزینه‌های توسعه، نگهداری و ارتقای زیرساخت فنی و سرورهای ابری.' },
                { title: 'تیم حقوقی و اعتبارسنجی', desc: 'هزینه تیم حقوقی و فرآیند اعتبارسنجی تخصصی پروژه‌ها.' },
                { title: 'تبلیغات و جذب کاربر', desc: 'هزینه‌های بازاریابی دیجیتال و کمپین‌های جذب کاربر.' },
              ].map((item, i) => (
                <div key={i} className="glass-card-dark rounded-xl p-5 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-premium">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="inline-block h-2 w-2 rounded-full bg-gray-400"></span>
                    <h4 className="font-semibold text-gray-800">{item.title}</h4>
                  </div>
                  <p className="text-sm leading-relaxed text-gray-600">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
