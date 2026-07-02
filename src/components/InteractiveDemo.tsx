import { useState, useEffect, useCallback } from 'react';

/* ───────────── Types ───────────── */

interface Project {
  id: number;
  title: string;
  targetAmount: number;
  currentAmount: number;
  investorsCount: number;
  expectedROI: number;
}

interface UserInvestment {
  projectId: number;
  projectTitle: string;
  amount: number;
  roi: number;
  date: string;
}

type View =
  | 'selection'
  | 'investor_list'
  | 'investor_profile'
  | 'contractor_dashboard'
  | 'contractor_add';

/* ───────────── Helpers ───────────── */

const fmt = (n: number) => n.toLocaleString('fa-IR');
const fmtFa = (n: number) => n.toLocaleString('fa-IR');

/* ───────────── Toast ───────────── */

function Toast({ message, onClose }: { message: string; onClose: () => void }) {
  useEffect(() => {
    const t = setTimeout(onClose, 3200);
    return () => clearTimeout(t);
  }, [onClose]);

  return (
    <div className="fixed bottom-8 left-1/2 z-50 -translate-x-1/2 animate-[slideUp_0.4s_ease-out]">
      <div className="flex items-center gap-3 rounded-2xl border border-green-200/60 bg-green-50/90 px-6 py-4 shadow-2xl backdrop-blur-xl">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-green-500 text-white text-sm">✓</div>
        <p className="text-sm font-semibold text-green-800">{message}</p>
      </div>
      <style>{`
        @keyframes slideUp {
          from { opacity:0; transform: translate(-50%, 24px); }
          to   { opacity:1; transform: translate(-50%, 0); }
        }
      `}</style>
    </div>
  );
}

/* ───────────── Progress Bar ───────────── */

function ProgressBar({ current, target }: { current: number; target: number }) {
  const pct = Math.min((current / target) * 100, 100);
  return (
    <div className="h-3 w-full overflow-hidden rounded-full bg-gray-200/60 backdrop-blur-sm">
      <div
        className="h-full rounded-full bg-gradient-to-l from-violet-500 to-fuchsia-500 transition-all duration-700 ease-out"
        style={{ width: `${pct}%` }}
      />
    </div>
  );
}

/* ───────────── Back Button ───────────── */

function BackButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="mb-8 inline-flex items-center gap-2 rounded-xl border border-white/40 bg-white/30 px-5 py-2.5 text-sm font-semibold text-gray-700 shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/50 hover:shadow-md"
    >
      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
      </svg>
      بازگشت به منوی اصلی دمو
    </button>
  );
}

/* ───────────── AnimatedNumber ───────────── */

function AnimatedNumber({ value, suffix }: { value: string; suffix?: string }) {
  const [anim, setAnim] = useState(false);
  useEffect(() => {
    setAnim(true);
    const t = setTimeout(() => setAnim(false), 300);
    return () => clearTimeout(t);
  }, [value]);

  return (
    <span className={`inline-block transition-transform duration-300 ${anim ? 'scale-105' : 'scale-100'}`}>
      {value}
      {suffix && <span className="mr-1 text-sm font-medium">{suffix}</span>}
    </span>
  );
}

/* ───────────── Stat Card ───────────── */

function StatCard({
  label,
  value,
  suffix,
  color,
  icon,
}: {
  label: string;
  value: string;
  suffix?: string;
  color: string;
  icon: React.ReactNode;
}) {
  const bgMap: Record<string, string> = {
    violet: 'bg-violet-100',
    green: 'bg-green-100',
    blue: 'bg-blue-100',
    amber: 'bg-amber-100',
    rose: 'bg-rose-100',
  };
  const textMap: Record<string, string> = {
    violet: 'text-violet-600',
    green: 'text-green-600',
    blue: 'text-blue-600',
    amber: 'text-amber-600',
    rose: 'text-rose-600',
  };

  return (
    <div className="glass-card rounded-2xl p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-premium">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500">{label}</p>
          <p className={`mt-1 text-2xl font-extrabold ${textMap[color] ?? 'text-gray-900'}`}>
            <AnimatedNumber value={value} suffix={suffix} />
          </p>
        </div>
        <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${bgMap[color] ?? 'bg-gray-100'}`}>
          {icon}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   MAIN COMPONENT
   ═══════════════════════════════════════════ */

const INITIAL_PROJECTS: Project[] = [
  {
    id: 1,
    title: 'احداث خط تولید لبنیات ارگانیک',
    targetAmount: 5_000_000_000,
    currentAmount: 3_200_000_000,
    investorsCount: 128,
    expectedROI: 25,
  },
  {
    id: 2,
    title: 'تکمیل مجتمع مسکونی مهر',
    targetAmount: 12_000_000_000,
    currentAmount: 4_800_000_000,
    investorsCount: 256,
    expectedROI: 30,
  },
];

export default function InteractiveDemo() {
  const [view, setView] = useState<View>('selection');
  const [projects, setProjects] = useState<Project[]>(INITIAL_PROJECTS);
  const [userInvestments, setUserInvestments] = useState<UserInvestment[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [investAmounts, setInvestAmounts] = useState<Record<number, number>>({});
  const [newProject, setNewProject] = useState({ title: '', targetAmount: '', roi: '' });
  const [fadeKey, setFadeKey] = useState(0);

  const goTo = useCallback((v: View) => {
    setFadeKey((k) => k + 1);
    setView(v);
  }, []);

  /* ─── Investor: Invest ─── */
  const handleInvest = (project: Project) => {
    const amount = investAmounts[project.id] ?? 1_000_000;
    if (amount <= 0) return;

    setProjects((prev) =>
      prev.map((p) =>
        p.id === project.id
          ? { ...p, currentAmount: p.currentAmount + amount, investorsCount: p.investorsCount + 1 }
          : p,
      ),
    );
    setUserInvestments((prev) => [
      ...prev,
      {
        projectId: project.id,
        projectTitle: project.title,
        amount,
        roi: project.expectedROI,
        date: new Date().toLocaleDateString('fa-IR'),
      },
    ]);
    setToast(`${fmt(amount)} تومان در «${project.title}» با موفقیت سرمایه‌گذاری شد!`);
    setTimeout(() => goTo('investor_profile'), 600);
  };

  /* ─── Contractor: Add Project ─── */
  const handleAddProject = () => {
    const title = newProject.title.trim();
    const target = Number(newProject.targetAmount);
    const roi = Number(newProject.roi);
    if (!title || target <= 0 || roi <= 0) return;

    setProjects((prev) => [
      ...prev,
      {
        id: Date.now(),
        title,
        targetAmount: target,
        currentAmount: 0,
        investorsCount: 0,
        expectedROI: roi,
      },
    ]);
    setNewProject({ title: '', targetAmount: '', roi: '' });
    setToast('پروژه جدید با موفقیت ثبت شد!');
    setTimeout(() => goTo('contractor_dashboard'), 600);
  };

  /* ─── Computed ─── */
  const totalInvested = userInvestments.reduce((s, i) => s + i.amount, 0);
  const totalProfit = userInvestments.reduce((s, i) => s + i.amount * (i.roi / 100), 0);
  const totalFundsRaised = projects.reduce((s, p) => s + p.currentAmount, 0);
  const totalTarget = projects.reduce((s, p) => s + p.targetAmount, 0);

  /* ═══════════════════════════════════
     VIEW RENDERING
     ═══════════════════════════════════ */

  const renderView = () => {
    switch (view) {
      /* ────────── VIEW 1: SELECTION ────────── */
      case 'selection':
        return (
          <div key={fadeKey} className="animate-[fadeIn_0.4s_ease-out]">
            <div className="grid gap-8 md:grid-cols-2">
              {/* Investor Card */}
              <button
                onClick={() => goTo('investor_list')}
                className="group relative overflow-hidden rounded-3xl border border-white/40 bg-white/40 p-10 text-right shadow-premium-lg backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-violet-500/10"
              >
                <div className="absolute -left-10 -top-10 h-40 w-40 rounded-full bg-violet-200/30 blur-3xl transition-all duration-500 group-hover:scale-150" />
                <div className="relative z-10">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-500 to-fuchsia-500 text-white shadow-lg shadow-violet-500/30">
                    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                    </svg>
                  </div>
                  <h3 className="mb-3 text-2xl font-extrabold text-gray-900">ورود به عنوان سرمایه‌گذار خرد</h3>
                  <p className="text-sm leading-7 text-gray-500">
                    پروژه‌ها را مشاهده کنید، سرمایه‌گذاری کنید و سود خود را پیگیری نمایید.
                  </p>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-violet-600 transition-all duration-200 group-hover:gap-3">
                    ورود
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                    </svg>
                  </div>
                </div>
              </button>

              {/* Contractor Card */}
              <button
                onClick={() => goTo('contractor_dashboard')}
                className="group relative overflow-hidden rounded-3xl border border-white/40 bg-white/40 p-10 text-right shadow-premium-lg backdrop-blur-md transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-amber-500/10"
              >
                <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber-200/30 blur-3xl transition-all duration-500 group-hover:scale-150" />
                <div className="relative z-10">
                  <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/30">
                    <svg className="h-8 w-8" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.5h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Z" />
                    </svg>
                  </div>
                  <h3 className="mb-3 text-2xl font-extrabold text-gray-900">ورود به عنوان مجری / پیمانکار</h3>
                  <p className="text-sm leading-7 text-gray-500">
                    پروژه‌های خود را ثبت کنید، سرمایه جذب کنید و پیشرفت تأمین مالی را مشاهده نمایید.
                  </p>
                  <div className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-amber-600 transition-all duration-200 group-hover:gap-3">
                    ورود
                    <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                    </svg>
                  </div>
                </div>
              </button>
            </div>
          </div>
        );

      /* ────────── VIEW 2: INVESTOR LIST ────────── */
      case 'investor_list':
        return (
          <div key={fadeKey} className="animate-[fadeIn_0.4s_ease-out]">
            <BackButton onClick={() => goTo('selection')} />

            <div className="mb-10 text-center">
              <h3 className="text-3xl font-extrabold text-gray-900">پروژه‌های سرمایه‌گذاری</h3>
              <p className="mt-2 text-gray-500">پروژه مورد نظر خود را انتخاب و سرمایه‌گذاری کنید</p>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((p) => {
                const pct = Math.min((p.currentAmount / p.targetAmount) * 100, 100);
                return (
                  <div
                    key={p.id}
                    className="rounded-3xl border border-white/40 bg-white/40 p-7 shadow-premium backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-premium-lg"
                  >
                    {/* Header */}
                    <div className="mb-4 flex items-start justify-between">
                      <h4 className="text-lg font-bold text-gray-900">{p.title}</h4>
                      <span className="rounded-full bg-violet-100/80 px-3 py-1 text-xs font-bold text-violet-700 backdrop-blur-sm">
                        {p.expectedROI}٪ سود
                      </span>
                    </div>

                    {/* Progress */}
                    <div className="mb-3">
                      <div className="mb-1 flex items-center justify-between text-xs text-gray-500">
                        <span>{fmt(p.currentAmount)} تومان</span>
                        <span>{pct.toFixed(0)}٪</span>
                      </div>
                      <ProgressBar current={p.currentAmount} target={p.targetAmount} />
                      <p className="mt-1 text-xs text-gray-400">هدف: {fmt(p.targetAmount)} تومان</p>
                    </div>

                    {/* Stats */}
                    <div className="mb-5 flex items-center gap-4">
                      <div className="flex items-center gap-1.5 text-sm text-gray-600">
                        <svg className="h-4 w-4 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                        </svg>
                        {fmt(p.investorsCount)} نفر
                      </div>
                    </div>

                    {/* Invest Input */}
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={100_000}
                        step={500_000}
                        placeholder="مبلغ (تومان)"
                        value={investAmounts[p.id] ?? ''}
                        onChange={(e) =>
                          setInvestAmounts((prev) => ({ ...prev, [p.id]: Number(e.target.value) }))
                        }
                        className="flex-1 rounded-xl border border-white/40 bg-white/40 px-4 py-3 text-right text-sm text-gray-900 shadow-sm backdrop-blur-md transition-all duration-200 focus:border-violet-300 focus:outline-none focus:ring-2 focus:ring-violet-100"
                      />
                      <button
                        onClick={() => handleInvest(p)}
                        className="whitespace-nowrap rounded-xl bg-violet-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-violet-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-violet-700 hover:shadow-xl active:scale-[0.97]"
                      >
                        سرمایه‌گذاری سریع
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );

      /* ────────── VIEW 3: INVESTOR PROFILE ────────── */
      case 'investor_profile':
        return (
          <div key={fadeKey} className="animate-[fadeIn_0.4s_ease-out]">
            <div className="flex flex-wrap items-center gap-4">
              <BackButton onClick={() => goTo('selection')} />
              <button
                onClick={() => goTo('investor_list')}
                className="mb-8 inline-flex items-center gap-2 rounded-xl border border-violet-200/60 bg-violet-50/60 px-5 py-2.5 text-sm font-semibold text-violet-700 shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-violet-100/80"
              >
                <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 15 3 9m0 0 6-6M3 9h12a6 6 0 0 1 0 12h-3" />
                </svg>
                بازگشت به لیست پروژه‌ها
              </button>
            </div>

            <div className="mb-10">
              <h3 className="text-3xl font-extrabold text-gray-900">پورتفوی سرمایه‌گذار</h3>
              <p className="mt-2 text-gray-500">خلاصه سرمایه‌گذاری‌ها و سود تخمینی شما</p>
            </div>

            {/* Summary Stats */}
            <div className="mb-8 grid gap-4 sm:grid-cols-3">
              <StatCard
                label="کل سرمایه‌گذاری"
                value={fmt(totalInvested)}
                suffix="تومان"
                color="violet"
                icon={
                  <svg className="h-6 w-6 text-violet-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18.75a60.07 60.07 0 0 1 15.797 2.101c.727.198 1.453-.342 1.453-1.096V18.75M3.75 4.5v.75A.75.75 0 0 1 3 6h-.75m0 0v-.375c0-.621.504-1.125 1.125-1.125H20.25M2.25 6v9m18-10.5v.75c0 .414.336.75.75.75h.75m-1.5-1.5h.375c.621 0 1.125.504 1.125 1.125v9.75c0 .621-.504 1.125-1.125 1.125h-.375m1.5-1.5H21a.75.75 0 0 0-.75.75v.75m0 0H3.75m0 0h-.375a1.125 1.125 0 0 1-1.125-1.125V15m1.5 1.5v-.75A.75.75 0 0 0 3 15h-.75M15 10.5a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm3 0h.008v.008H18V10.5Zm-12 0h.008v.008H6V10.5Z" />
                  </svg>
                }
              />
              <StatCard
                label="سود تخمینی سالانه"
                value={fmt(totalProfit)}
                suffix="تومان"
                color="green"
                icon={
                  <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18 9 11.25l4.306 4.306a11.95 11.95 0 0 1 5.814-5.518l2.74-1.22m0 0-5.94-2.281m5.94 2.28-2.28 5.941" />
                  </svg>
                }
              />
              <StatCard
                label="تعداد سرمایه‌گذاری‌ها"
                value={fmtFa(userInvestments.length)}
                suffix="مورد"
                color="blue"
                icon={
                  <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 0 1 0 3.75H5.625a1.875 1.875 0 0 1 0-3.75Z" />
                  </svg>
                }
              />
            </div>

            {/* Investment List */}
            {userInvestments.length === 0 ? (
              <div className="rounded-3xl border border-dashed border-gray-300/60 bg-white/20 p-12 text-center backdrop-blur-md">
                <svg className="mx-auto mb-4 h-16 w-16 text-gray-300" fill="none" viewBox="0 0 24 24" strokeWidth="1" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 13.5h3.86a2.25 2.25 0 0 1 2.012 1.244l.256.512a2.25 2.25 0 0 0 2.013 1.244h3.218a2.25 2.25 0 0 0 2.013-1.244l.256-.512a2.25 2.25 0 0 1 2.013-1.244h3.859m-19.5.338V18a2.25 2.25 0 0 0 2.25 2.25h15A2.25 2.25 0 0 0 21.75 18v-4.162c0-.224-.034-.447-.1-.661L19.24 5.338a2.25 2.25 0 0 0-2.15-1.588H6.911a2.25 2.25 0 0 0-2.15 1.588L2.35 13.177a2.25 2.25 0 0 0-.1.661Z" />
                </svg>
                <p className="text-gray-500">هنوز سرمایه‌گذاری‌ای انجام نشده است.</p>
                <button
                  onClick={() => goTo('investor_list')}
                  className="mt-4 rounded-xl bg-violet-600 px-6 py-3 text-sm font-bold text-white shadow-lg transition-all hover:-translate-y-0.5 hover:bg-violet-700"
                >
                  مشاهده پروژه‌ها
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {userInvestments.map((inv, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-2xl border border-white/40 bg-white/40 p-5 shadow-sm backdrop-blur-md transition-all duration-200 hover:shadow-premium"
                  >
                    <div>
                      <p className="font-bold text-gray-900">{inv.projectTitle}</p>
                      <p className="mt-1 text-xs text-gray-400">{inv.date}</p>
                    </div>
                    <div className="text-left">
                      <p className="text-lg font-extrabold text-violet-600">{fmt(inv.amount)} تومان</p>
                      <p className="text-xs text-green-600">سود تخمینی: {fmt(inv.amount * (inv.roi / 100))} تومان</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      /* ────────── VIEW 4: CONTRACTOR DASHBOARD ────────── */
      case 'contractor_dashboard':
        return (
          <div key={fadeKey} className="animate-[fadeIn_0.4s_ease-out]">
            <BackButton onClick={() => goTo('selection')} />

            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3 className="text-3xl font-extrabold text-gray-900">داشبورد مجری</h3>
                <p className="mt-2 text-gray-500">مدیریت پروژه‌ها و مشاهده وضعیت تأمین مالی</p>
              </div>
              <button
                onClick={() => goTo('contractor_add')}
                className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-amber-500/25 transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-600 hover:shadow-xl active:scale-[0.97]"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                ثبت پروژه جدید
              </button>
            </div>

            {/* Summary Stat */}
            <div className="mb-8 grid gap-4 sm:grid-cols-3">
              <StatCard
                label="کل سرمایه جذب‌شده"
                value={fmt(totalFundsRaised)}
                suffix="تومان"
                color="amber"
                icon={
                  <svg className="h-6 w-6 text-amber-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6v12m-3-2.818.879.659c1.171.879 3.07.879 4.242 0 1.172-.879 1.172-2.303 0-3.182C13.536 12.219 12.768 12 12 12c-.725 0-1.45-.22-2.003-.659-1.106-.879-1.106-2.303 0-3.182s2.9-.879 4.006 0l.415.33M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                  </svg>
                }
              />
              <StatCard
                label="تعداد پروژه‌ها"
                value={fmtFa(projects.length)}
                suffix="پروژه"
                color="blue"
                icon={
                  <svg className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 21h19.5m-18-18v18m10.5-18v18m6-13.5V21M6.75 6.75h.75m-.75 3h.75m-.75 3h.75m3-6h.75m-.75 3h.75m-.75 3h.75M6.75 21v-3.375c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21M3 3h12m-.75 4.5H21m-3.75 3.5h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Zm0 3h.008v.008h-.008v-.008Z" />
                  </svg>
                }
              />
              <StatCard
                label="درصد تأمین کل"
                value={totalTarget > 0 ? ((totalFundsRaised / totalTarget) * 100).toFixed(1) : '0'}
                suffix="%"
                color="green"
                icon={
                  <svg className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 13.125C3 12.504 3.504 12 4.125 12h2.25c.621 0 1.125.504 1.125 1.125v6.75C7.5 20.496 6.996 21 6.375 21h-2.25A1.125 1.125 0 0 1 3 19.875v-6.75ZM9.75 8.625c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V8.625ZM16.5 4.125c0-.621.504-1.125 1.125-1.125h2.25C20.496 3 21 3.504 21 4.125v15.75c0 .621-.504 1.125-1.125 1.125h-2.25a1.125 1.125 0 0 1-1.125-1.125V4.125Z" />
                  </svg>
                }
              />
            </div>

            {/* Projects List */}
            <div className="space-y-5">
              {projects.map((p) => {
                const pct = Math.min((p.currentAmount / p.targetAmount) * 100, 100);
                return (
                  <div
                    key={p.id}
                    className="rounded-2xl border border-white/40 bg-white/40 p-6 shadow-sm backdrop-blur-md transition-all duration-200 hover:shadow-premium"
                  >
                    <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
                      <h4 className="text-lg font-bold text-gray-900">{p.title}</h4>
                      <span className="rounded-full bg-amber-100/80 px-3 py-1 text-xs font-bold text-amber-700">
                        ROI: {p.expectedROI}٪
                      </span>
                    </div>
                    <div className="mb-2 flex items-center justify-between text-xs text-gray-500">
                      <span>
                        تأمین‌شده: <span className="font-semibold text-gray-700">{fmt(p.currentAmount)}</span> از {fmt(p.targetAmount)} تومان
                      </span>
                      <span className="font-bold text-violet-600">{pct.toFixed(1)}٪</span>
                    </div>
                    <ProgressBar current={p.currentAmount} target={p.targetAmount} />
                    <div className="mt-3 flex items-center gap-4 text-xs text-gray-500">
                      <span className="flex items-center gap-1">
                        <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M15 19.128a9.38 9.38 0 0 0 2.625.372 9.337 9.337 0 0 0 4.121-.952 4.125 4.125 0 0 0-7.533-2.493M15 19.128v-.003c0-1.113-.285-2.16-.786-3.07M15 19.128v.106A12.318 12.318 0 0 1 8.624 21c-2.331 0-4.512-.645-6.374-1.766l-.001-.109a6.375 6.375 0 0 1 11.964-3.07M12 6.375a3.375 3.375 0 1 1-6.75 0 3.375 3.375 0 0 1 6.75 0Zm8.25 2.25a2.625 2.625 0 1 1-5.25 0 2.625 2.625 0 0 1 5.25 0Z" />
                        </svg>
                        {fmt(p.investorsCount)} سرمایه‌گذار
                      </span>
                      <span className="flex items-center gap-1 text-green-600">
                        سود مورد انتظار: {p.expectedROI}٪
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );

      /* ────────── VIEW 5: ADD PROJECT FORM ────────── */
      case 'contractor_add':
        return (
          <div key={fadeKey} className="animate-[fadeIn_0.4s_ease-out]">
            <BackButton onClick={() => goTo('selection')} />
            <button
              onClick={() => goTo('contractor_dashboard')}
              className="mb-8 ml-4 inline-flex items-center gap-2 rounded-xl border border-amber-200/60 bg-amber-50/60 px-5 py-2.5 text-sm font-semibold text-amber-700 shadow-sm backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:bg-amber-100/80"
            >
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth="2" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 15 3 9m0 0 6-6M3 9h12a6 6 0 0 1 0 12h-3" />
              </svg>
              بازگشت به داشبورد
            </button>

            <div className="mx-auto max-w-2xl">
              <div className="mb-10 text-center">
                <h3 className="text-3xl font-extrabold text-gray-900">ثبت پروژه جدید</h3>
                <p className="mt-2 text-gray-500">اطلاعات پروژه خود را وارد کنید</p>
              </div>

              <div className="rounded-3xl border border-white/40 bg-white/40 p-8 shadow-premium-lg backdrop-blur-md">
                {/* Project Name */}
                <div className="mb-6">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">نام پروژه</label>
                  <input
                    type="text"
                    value={newProject.title}
                    onChange={(e) => setNewProject((s) => ({ ...s, title: e.target.value }))}
                    placeholder="مثال: احداث کارخانه بسته‌بندی"
                    className="w-full rounded-xl border border-white/40 bg-white/40 px-4 py-3.5 text-right text-gray-900 shadow-sm backdrop-blur-md transition-all duration-200 focus:border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-100"
                  />
                </div>

                {/* Target Amount */}
                <div className="mb-6">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">مبلغ هدف تأمین مالی (تومان)</label>
                  <input
                    type="number"
                    value={newProject.targetAmount}
                    onChange={(e) => setNewProject((s) => ({ ...s, targetAmount: e.target.value }))}
                    placeholder="مثال: ۱۰,۰۰۰,۰۰۰,۰۰۰"
                    min={0}
                    step={1_000_000}
                    className="w-full rounded-xl border border-white/40 bg-white/40 px-4 py-3.5 text-right text-gray-900 shadow-sm backdrop-blur-md transition-all duration-200 focus:border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-100"
                  />
                  {Number(newProject.targetAmount) > 0 && (
                    <p className="mt-2 text-xs text-gray-400">{fmt(Number(newProject.targetAmount))} تومان</p>
                  )}
                </div>

                {/* Expected ROI */}
                <div className="mb-8">
                  <label className="mb-2 block text-sm font-semibold text-gray-700">درصد سود مورد انتظار (ROI)</label>
                  <input
                    type="number"
                    value={newProject.roi}
                    onChange={(e) => setNewProject((s) => ({ ...s, roi: e.target.value }))}
                    placeholder="مثال: ۲۵"
                    min={0}
                    max={100}
                    step={1}
                    className="w-full rounded-xl border border-white/40 bg-white/40 px-4 py-3.5 text-right text-gray-900 shadow-sm backdrop-blur-md transition-all duration-200 focus:border-amber-300 focus:outline-none focus:ring-2 focus:ring-amber-100"
                  />
                  {Number(newProject.roi) > 0 && (
                    <p className="mt-2 text-xs text-gray-400">
                      سود تخمینی برای سرمایه‌گذاران: {Number(newProject.roi)}٪ سالانه
                    </p>
                  )}
                </div>

                {/* Submit */}
                <button
                  onClick={handleAddProject}
                  disabled={!newProject.title.trim() || Number(newProject.targetAmount) <= 0 || Number(newProject.roi) <= 0}
                  className="w-full rounded-xl bg-amber-500 py-4 text-base font-bold text-white shadow-lg shadow-amber-500/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-600 hover:shadow-xl active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0"
                >
                  ثبت پروژه
                </button>
              </div>
            </div>
          </div>
        );
    }
  };

  /* ═══════════════════════════════════
     MAIN RENDER
     ═══════════════════════════════════ */
  return (
    <section id="demo" className="relative flex min-h-screen items-center">
      <div className="mx-auto w-full max-w-7xl px-4 py-24 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="mb-16 text-center">
          <span className="mb-4 inline-block rounded-full bg-violet-100/80 px-4 py-1.5 text-sm font-medium text-violet-700 backdrop-blur-sm">
            بخش ۱۱
          </span>
          <h2 className="mb-4 text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
            دموی تعاملی
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-gray-500">
            شبیه‌ساز کامل پلتفرم سرمایه‌گذاری جمعی — تجربه کنید، سرمایه‌گذاری کنید، مدیریت کنید
          </p>
          <div className="mx-auto mt-6 h-1 w-24 rounded-full bg-violet-200"></div>
        </div>

        {/* Glassmorphic Container */}
        <div className="mx-auto max-w-5xl overflow-hidden rounded-3xl border border-white/30 bg-white/20 shadow-premium-lg backdrop-blur-xl p-8 sm:p-10">
          {renderView()}
        </div>
      </div>

      {/* Toast */}
      {toast && <Toast message={toast} onClose={() => setToast(null)} />}

      {/* Global animation keyframes */}
      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(12px); }
          to   { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}
