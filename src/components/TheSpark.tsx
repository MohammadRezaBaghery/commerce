export default function TheSpark() {
  return (
    <section
      id="spark"
      className="relative flex min-h-screen items-center"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-amber-100/80 px-4 py-1.5 text-sm font-medium text-amber-700 backdrop-blur-sm">
            بخش ۲
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            جرقه اولیه ایده
          </h2>
          <div className="mx-auto h-1 w-24 rounded-full bg-amber-200"></div>
        </div>

        {/* Two-card side-by-side layout */}
        <div className="grid items-stretch gap-8 lg:grid-cols-2">
          {/* Problem Card */}
          <div className="glass-card rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-premium-lg">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-100">
                <svg
                  className="h-6 w-6 text-red-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M15.362 5.214A8.252 8.252 0 0 1 12 21 8.25 8.25 0 0 1 6.038 7.047 8.287 8.287 0 0 0 9 9.601a8.983 8.983 0 0 1 3.361-6.867 8.21 8.21 0 0 0 3 2.48Z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 18a3.75 3.75 0 0 0 .495-7.468 5.99 5.99 0 0 0-1.925 3.547 5.975 5.975 0 0 1-2.133-1.001A3.75 3.75 0 0 0 12 18Z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900">تضاد اقتصادی</h3>
            </div>
            <p className="leading-relaxed text-gray-600">
              تضاد اقتصادی جامعه جرقه این ایده بود. از یک سو تورم ارزش
              پول‌های خرد (۱ تا ۱۰ میلیون تومان) را کم می‌کند و از سوی دیگر
              کارآفرینان برای تامین مالی درگیر بروکراسی پیچیده بانکی هستند.
            </p>
          </div>

          {/* Solution Card */}
          <div className="glass-card rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-premium-lg">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100">
                <svg
                  className="h-6 w-6 text-green-600"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="1.5"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M12 18v-5.25m0 0a6.01 6.01 0 0 0 1.5-.189m-1.5.189a6.01 6.01 0 0 1-1.5-.189m3.75 7.478a12.06 12.06 0 0 1-4.5 0m3.75 2.383a14.406 14.406 0 0 1-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 1 0-7.517 0c.85.493 1.509 1.333 1.509 2.316V18"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900">راه‌حل ما</h3>
            </div>
            <p className="leading-relaxed text-gray-600">
              ایجاد واسطه آنلاین برای هدایت نقدینگی خرد به پروژه‌های مولد (مثل
              احداث کارخانه) با تقسیم پروژه به سهام‌های کوچک.
            </p>
            {/* Badge */}
            <div className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-50/80 px-4 py-2 backdrop-blur-sm">
              <svg
                className="h-4 w-4 text-blue-600"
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
              <span className="text-sm font-medium text-blue-700">
                بیش از ۹۰ درصد فرآیندها کاملاً آنلاین است.
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
