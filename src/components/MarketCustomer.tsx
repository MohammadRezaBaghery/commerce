interface PersonaProps {
  name: string;
  role: string;
  avatar: string;
  need: string;
  problem: string;
  accentColor: string;
}

function PersonaCard({ name, role, avatar, need, problem, accentColor }: PersonaProps) {
  return (
    <div className="glass-card rounded-2xl p-8 transition-all duration-300 hover:-translate-y-1 hover:shadow-premium-lg">
      {/* Avatar + Name */}
      <div className="mb-6 flex items-center gap-4">
        <div className={`flex h-16 w-16 items-center justify-center rounded-2xl ${accentColor} text-2xl`}>
          {avatar}
        </div>
        <div>
          <h4 className="text-xl font-bold text-gray-900">{name}</h4>
          <p className="text-sm text-gray-500">{role}</p>
        </div>
      </div>

      {/* Details */}
      <div className="space-y-4">
        <div className="rounded-xl bg-blue-50/80 p-4 backdrop-blur-sm">
          <div className="mb-1 flex items-center gap-2">
            <svg className="h-4 w-4 text-blue-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
            </svg>
            <span className="text-xs font-semibold text-blue-700">نیاز اصلی</span>
          </div>
          <p className="text-sm leading-relaxed text-blue-800">{need}</p>
        </div>

        <div className="rounded-xl bg-red-50/80 p-4 backdrop-blur-sm">
          <div className="mb-1 flex items-center gap-2">
            <svg className="h-4 w-4 text-red-600" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z" />
            </svg>
            <span className="text-xs font-semibold text-red-700">مشکل فعلی</span>
          </div>
          <p className="text-sm leading-relaxed text-red-800">{problem}</p>
        </div>
      </div>
    </div>
  );
}

export default function MarketCustomer() {
  return (
    <section
      id="market"
      className="relative flex min-h-screen items-center"
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-teal-100/80 px-4 py-1.5 text-sm font-medium text-teal-700 backdrop-blur-sm">
            بخش ۶
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            تحلیل بازار و مشتری
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-500">
            شناسایی پرسونای مخاطبان هدف و نیازهای آن‌ها
          </p>
          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-teal-200"></div>
        </div>

        {/* Persona cards */}
        <div className="mx-auto grid max-w-4xl gap-8 md:grid-cols-2">
          <PersonaCard
            name="علی"
            role="کارمند"
            avatar="👨‍💼"
            need="حفظ ارزش پس‌اندازهای ۵ تا ۲۰ میلیون تومانی"
            problem="تورم و غیرقابل دسترس بودن بازارهای مسکن و طلا"
            accentColor="bg-blue-100"
          />
          <PersonaCard
            name="مهندس رضایی"
            role="پیمانکار"
            avatar="👷‍♂️"
            need="تامین نقدینگی سریع برای تکمیل پروژه مسکونی"
            problem="سودهای بالای بانکی و وثیقه‌های سنگین"
            accentColor="bg-amber-100"
          />
        </div>
      </div>
    </section>
  );
}
