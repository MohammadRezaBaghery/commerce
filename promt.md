System Prompt for Coding Agent:

"Act as a frontend developer. Create a single-page React application skeleton using ONLY React and Tailwind CSS. Do not use any external UI libraries (no Shadcn, no MUI, etc.).

Core Requirements:

Set the layout to Right-to-Left (RTL) natively using dir="rtl" and standard Tailwind utilities.

Implement a fixed/sticky top Navbar with smooth scrolling links to 12 specific sections.

Create 12 empty functional components (or simple <section> tags) representing the required sections.

Give each section a minimum height of min-h-screen, a clear heading in Persian, and alternate their background colors slightly (e.g., bg-white and bg-gray-50) so I can visually distinguish them.

Ensure a clean, minimal, and modern design vibe.

The 12 Sections are:

صفحه اصلی (Landing Page)

جرقه اولیه (The Spark)

بلوغ ایده (Idea Maturity)

تحلیل ارزش‌آفرینی (Value Creation)

بوم کسب‌وکار (Business Model Canvas)

تحلیل بازار و مشتری (Market & Customer)

تحلیل رقبا (Competitor Analysis)

طرح بازاریابی (Marketing Plan)

مدل درآمدی (Revenue Model)

تحلیل واسطه‌گری (Intermediation)

دموی تعاملی (Interactive Demo)

نقشه راه توسعه (Development Roadmap)

Please generate the entire code in one go, placing all sections inside the main App component for now so I can test the scrolling navigation."

use pnpm

--------------------------------------------------------------------------------

Great. Now let's update ONLY the first section: 'صفحه اصلی' (Landing Page).
Replace the empty placeholder with a modern, high-converting Hero Section using Tailwind CSS.

Layout & Vibe: > Create a two-column layout for large screens (text on the right, visual placeholder on the left). Use a clean, trustworthy financial vibe with modern typography.

Include the following Persian content:

Title (H1): پلتفرم سرمایه‌گذاری جمعی مولد (Crowdinvesting)

Value Proposition (Subtitle): نقدینگی‌های خرد شما، موتور محرک پروژه‌های کلان. ارزش پولتان را با سرمایه‌گذاری در اقتصاد واقعی حفظ کنید.

The Problem: تورم فزاینده، ارزش پس‌اندازهای خرد را می‌بلعد و از طرفی، کارآفرینان درگیر بروکراسی پیچیده بانکی هستند.

The Solution: ما پروژه‌های بزرگ (مثل احداث خطوط تولید) را به قطعات کوچک سهام (مثلاً ۱ میلیون تومانی) تبدیل می‌کنیم تا با چند کلیک، شریک سود واقعی شوید.

Call to Actions (Buttons): >     1. Primary Button: 'مشاهده دمو' (Link this to the 11th section later)
2. Secondary Button (Outline): 'شروع سرمایه‌گذاری'

Trust Element / Competitive Advantage: A small badge or text below the buttons saying: 'امنیت بالا: احراز هویت و قراردادهای هوشمند کاملاً آنلاین.'

Make sure to use appropriate Tailwind classes for spacing (gap, padding), typography (text-balance, leading-relaxed), and button hover states.




--------------------------------------------------------------------------------------------------------



, and 4 based on the project documents. Maintain the modern, minimal RTL UI with Tailwind CSS. Use subtle background colors to separate the sections.

Section 2: جرقه اولیه (The Spark)

UI Concept: A simple, clean two-card layout or a side-by-side text presentation.

Content:

Title: جرقه اولیه ایده

Text: تضاد اقتصادی جامعه جرقه این ایده بود. از یک سو تورم ارزش پول‌های خرد (۱ تا ۱۰ میلیون تومان) را کم می‌کند و از سوی دیگر کارآفرینان برای تامین مالی درگیر بروکراسی پیچیده بانکی هستند.

Solution: ایجاد واسطه آنلاین برای هدایت نقدینگی خرد به پروژه‌های مولد (مثل احداث کارخانه) با تقسیم پروژه به سهام‌های کوچک.

Badge/Note: بیش از ۹۰ درصد فرآیندها کاملاً آنلاین است.

Section 3: بلوغ ایده (Idea Maturity)

UI Concept: A clean Grid of cards or an Accordion (Q&A style) to display the maturity analysis.

Content (Questions & Answers):

آیا مشتری منتظر این ایده است؟ بله، بورس پیچیده است و ملک/طلا سرمایه کلان می‌خواهد. این پلتفرم خلأ میان پس‌انداز خرد و سرمایه‌گذاری کلان را پر می‌کند.

نوع ایده چیست؟ ترکیبی و تطبیقی. ترکیب مدل جهانی سرمایه‌گذاری جمعی با مدل‌های سنتی (مشارکت و مضاربه).

مقیاس‌پذیری چقدر است؟ بسیار بالا؛ به دلیل دیجیتال بودن، از یک پروژه مسکونی تا نیروگاه‌های خورشیدی در کل کشور قابل گسترش است.

استراتژی چرخش (Pivot) در صورت شکست: تبدیل پلتفرم به تأمین مالی جمعی خیریه یا پیش‌فروش محصولات با تخفیف.

Section 4: تحلیل ارزش‌آفرینی (Value Creation)

UI Concept: A 3-column or 4-column grid with modern, lightweight icons (e.g., using Lucide React if available, or simple CSS shapes/emojis) for each value proposition.

Content:

ارزش بکارگیری: مدیریت آنلاین سبد دارایی (برای مردم) و دسترسی سریع به منابع مالی (برای پیمانکار).

ارزش مبادله‌ای: تبدیل نقدینگی خرد به سهام دارایی‌های فیزیکی با قابلیت خرید و فروش.

ارزش استراتژیک: شبکه‌سازی عظیم برای تامین مالی پروژه‌های ملی بدون نیاز به بودجه دولتی.

ارزش برای مردم: دسترسی به بازارهای ممنوعه (مثل مالکیت بخشی از یک کارخانه با ۵ میلیون تومان).

Please output the updated React code for these three sections.



------------------------------------------------------------------------------------------------



e-commerce project requirements. Maintain the same modern, minimal, RTL Tailwind CSS design system.

Section 5: بوم مدل کسب‌وکار (Business Model Canvas)

UI Concept: Create a visual CSS Grid layout that mimics the traditional 9-block Business Model Canvas. Use subtle borders and distinct background tints for each block to make it readable.

Content (Persian):

بخش مشتریان (Customer Segments): سرمایه‌گذاران خرد (عامه مردم)، پیمانکاران و صاحبان پروژه‌های کلان.

ارزش پیشنهادی (Value Propositions): حفظ ارزش پول در برابر تورم برای مردم، تامین مالی سریع و بدون بروکراسی برای پیمانکاران.

کانال‌ها (Channels): پلتفرم تحت وب، شبکه‌های اجتماعی، کمپین‌های دیجیتال.

ارتباط با مشتری (Customer Relationships): پشتیبانی آنلاین، داشبورد شفافیت پیشرفت پروژه‌ها، شبکه‌سازی.

جریان درآمدی (Revenue Streams): کارمزد از سود سرمایه‌گذاران، هزینه ثبت و ارزیابی پروژه از پیمانکاران.

منابع کلیدی (Key Resources): زیرساخت نرم‌افزاری امن (Smart Contracts)، تیم حقوقی و اعتبارسنجی.

فعالیت‌های کلیدی (Key Activities): توسعه و نگهداری پلتفرم، ارزیابی ریسک پروژه‌ها، بازاریابی.

شرکای کلیدی (Key Partners): بانک‌ها (برای درگاه و ضمانت‌نامه)، شرکت‌های بیمه، سازمان‌های رگولاتوری.

ساختار هزینه (Cost Structure): هزینه‌های توسعه زیرساخت و سرور، حقوق پرسنل متخصص، هزینه‌های بازاریابی.

Section 6: تحلیل بازار و مشتری (Market & Customer)

UI Concept: Display two distinct "User Persona" profile cards side-by-side.

Content:

Persona 1: نام: علی (کارمند) | نیاز اصلی: حفظ ارزش پس‌اندازهای ۵ تا ۲۰ میلیون تومانی | مشکل فعلی: تورم و غیرقابل دسترس بودن بازارهای مسکن و طلا.

Persona 2: نام: مهندس رضایی (پیمانکار) | نیاز اصلی: تامین نقدینگی سریع برای تکمیل پروژه مسکونی | مشکل فعلی: سودهای بالای بانکی و وثیقه‌های سنگین.

Section 7: تحلیل صنعت و رقبا (Competitor Analysis)

UI Concept: A responsive comparison table (Table element or Grid) comparing our platform against alternatives. Highlight our platform's row or column to make it stand out.

Content Headers: نام جایگزین | نوع خدمت | نقاط قوت | نقاط ضعف

Rows:

سیستم بانکی | سپرده‌گذاری | امنیت بالا | سود بسیار کمتر از تورم

بازار طلا و ارز | خرید فیزیکی | نقدشوندگی سریع | ریسک سرقت، حباب قیمتی

مشارکت سنتی | سرمایه‌گذاری آفلاین | سود بالا | نیاز به سرمایه کلان، ریسک کلاهبرداری

پلتفرم ما (Our Platform) | سرمایه‌گذاری جمعی دیجیتال | شروع با سرمایه خرد، شفافیت، سود مولد | نیاز به اعتمادسازی اولیه در بازار

Ensure all text is right-aligned (text-right) and optimized for readability





-----------------------------------------------------------------------------------------------------


Sections 8, 9, and 10 based on the project documents. Keep the RTL Tailwind CSS design clean and consistent.

Section 8: طرح بازاریابی (Marketing Plan)

UI Concept: Create a visual "Marketing Funnel" (قیف بازاریابی). You can represent this using a stacked list or centered cards that narrow down, or simply a well-structured timeline/steps component.

Content:

مرحله ۱: آگاهی (Awareness) - کمپین‌های دیجیتال و سئو برای معرفی حفظ ارزش پول.

مرحله ۲: علاقه‌مندی (Interest) - تولید محتوای آموزشی درباره مزایای اقتصاد مولد.

مرحله ۳: ارزیابی (Evaluation) - نمایش شفاف پروژه‌های موفق و سودهای پرداختی در سایت.

مرحله ۴: سرمایه‌گذاری (Action) - ثبت‌نام آسان و خرید اولین سهم با مبالغ خرد.

مرحله ۵: معرفی (Referral) - سیستم پاداش‌دهی برای دعوت از دوستان.

Section 9: مدل درآمدی و ساختار هزینه (Revenue Model & Costs)

UI Concept: Two distinct areas or large cards. One for "Revenue Streams" (جریان‌های درآمدی) and one for "Cost Structure" (ساختار هزینه). Use subtle green tints for revenue and subtle red/gray for costs.

Content:

مدل‌های درآمدزایی:

کارمزد موفقیت: دریافت درصد کمی از سود خالص سرمایه‌گذاران پس از اتمام پروژه.

هزینه ثبت پروژه: دریافت مبلغ ثابت از پیمانکاران برای ارزیابی و لیست کردن پروژه در پلتفرم.

هزینه‌های اصلی: توسعه زیرساخت و سرورها، تیم حقوقی و اعتبارسنجی پروژه‌ها، تبلیغات و جذب کاربر.

Section 10: تحلیل واسطه‌گری (Intermediation Analysis)

UI Concept: A "Traditional vs. Our Platform" visual representation. You can use two columns comparing the old way (many middlemen) with the new way (Direct connection).

Content:

روش سنتی (حذف واسطه‌ها): بانک‌ها (با سودهای بالا)، دلالان و بروکراسی‌های پیچیده اداری حذف می‌شوند.

پلتفرم ما (به عنوان واسطه دیجیتال): ایجاد یک نقطه تماس واحد (Single Point of Contact).

ارزش این واسطه‌گری: تجمیع سرمایه‌های خرد (صرفه‌جویی مقیاس)، کاهش تعداد قراردادها، و کاهش ریسک از طریق قراردادهای هوشمند (Smart Contracts) و اعتبارسنجی تخصصی.

Ensure all sections have proper padding (py-16 or py-24) and headings are clearly visible


--------------------------------------------------------------------------------------------



The intermediation section looks fantastic. Now, let's build the final two sections: Section 11 and Section 12. Maintain the same RTL Tailwind CSS styling, keeping the code clean and modern.

Section 11: دموی تعاملی (Interactive Demo) - CRITICAL TECHNICAL PART

UI Concept: A functional "Investment Calculator" that looks like a modern SaaS dashboard widget. Use React useState to make it fully interactive.

Functionality & Layout: Split the section into two parts (e.g., Grid or Flex):

Right Column (Input Form):

Dropdown/Select: "انتخاب پروژه" (Select Project). Options: 1. احداث خط تولید لبنیات (سود پیش‌بینی‌شده: ۲۵٪) | 2. تکمیل مجتمع مسکونی مهر (سود پیش‌بینی‌شده: ۳۰٪).

Number Input: "مبلغ سرمایه‌گذاری (تومان)" (Investment Amount). Default value: 5,000,000.

Left Column (Dynamic Dashboard Results):

Display stat cards that update instantly when inputs change:

تعداد سهام (Number of Shares): Assuming 1 share = 1,000,000 Tomans. (e.g., Amount / 1,000,000).

سود سالانه تقریبی (Estimated Annual Profit): Amount * (25% or 30% depending on selected project).

کل سرمایه در پایان سال (Total Capital): Amount + Estimated Profit.

A "ثبت‌نام و سرمایه‌گذاری" (Invest Now) button that simply shows a Javascript alert or changes text to "با موفقیت ثبت شد!" (Successfully submitted) when clicked, to simulate the action.

Section 12: نقشه راه توسعه (Development Roadmap)

UI Concept: A clean, vertical or horizontal Timeline component.

Content (Timeline steps):

فاز ۱ (MVP - نسخه فعلی): پیاده‌سازی لندینگ پیج، تحلیل‌ها و دموی ماشین‌حساب سرمایه‌گذاری خرد.

فاز ۲ (برنامه سه‌ماهه): اضافه کردن احراز هویت آنلاین (KYC) کاربران، اتصال به درگاه پرداخت بانکی و ایجاد داشبورد کاربری واقعی.

فاز ۳ (برنامه شش‌ماهه): راه‌اندازی بازار ثانویه برای خرید و فروش سهام بین کاربران، انتشار اپلیکیشن موبایل، و عقد قرارداد با بیمه برای کاهش ریسک.

Ensure the interactive demo handles state changes smoothly without crashing.



-------------------------------------------------------------------------------------




steps carefully:

1. Component Refactoring (Architecture)
Create a new folder named components inside your src directory.

Extract all 12 sections into individual React functional components inside the components folder (e.g., LandingPage.jsx, TheSpark.jsx, IdeaMaturity.jsx, ..., InteractiveDemo.jsx, Roadmap.jsx).

Keep the main App.jsx as the clean orchestrator that imports all these components and holds the global layout/Navbar.

2. Visual & UI/UX Upgrade (Modern Minimalist & Glassmorphism)
Typography & Fonts: Ensure the app looks premium. If a modern Persian font family like Vazirmatn or IRANSans is configured, apply it. Otherwise, clean up the text scaling using consistent Tailwind tracking and font weights (font-bold, tracking-tight, leading-relaxed).

Glassmorphism Effects: Apply modern glass effects to the key cards, comparison tables, and dashboard containers using Tailwind utilities:

Use combinations of transparent backgrounds (bg-white/70 or bg-slate-50/60).

Add backdrop blur (backdrop-blur-md or backdrop-blur-lg).

Add ultra-thin, elegant borders (border border-white/40 or border-gray-200/50).

Use soft, premium shadows (shadow-xl shadow-slate-100/50).

Interactive Enhancements:

Add smooth hover states to all buttons and actionable cards (transition-all duration-300 ease-in-out hover:-translate-y-1 hover:shadow-2xl).

In the Interactive Demo (Calculator), make the dynamic output numbers light up or scale beautifully when they change.

Background Gradients: Instead of flat background colors, use very subtle, soft radial or linear gradients (bg-gradient-to-br from-white via-slate-50 to-indigo-50/30) to give depth to the single-page layout.

Output the structural refactoring plan and the enhanced code for App.jsx and the newly designed components.




--------------------------------------------------------------------------------------------------------------------


The current UI needs two critical fixes:

1. Fix the Navbar Wrapping (منوهای دو خطی):
The top navigation menu has 12 items and is breaking into two lines, which looks messy.

Fix this by using whitespace-nowrap on the nav links.

Reduce the font size slightly (e.g., text-sm).

Reduce the gap between items.

Make the nav container horizontally scrollable by adding overflow-x-auto and hiding the scrollbar (scrollbar-width: none or hiding it via Tailwind plugins/custom CSS). It MUST stay on one single line.

2. Implement REAL Glassmorphism:
The cards currently have a solid white background, so the glass effect is completely invisible.

Step A (Global Background): Apply a beautiful, modern, soft gradient to the main App background (the body or main wrapper) so the glass has something to refract. For example: bg-gradient-to-br from-slate-100 via-indigo-50/50 to-purple-50/30.

Step B (Glass Cards): Find all the cards (like the Persona cards, Calculator dashboard, and comparison table) and replace their solid backgrounds with true glass classes. Use: bg-white/40 backdrop-blur-md border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] rounded-2xl. Ensure there is NO bg-white overriding them.

Please update the App.jsx and the respective component files to reflect these fixes."


----------------------------------------------------------------------------------------------------


The UI is still lacking the true Glassmorphism effect. The background is too flat (white) so the blur doesn't show, and the cards seem to still have solid backgrounds. Let's fix this completely to achieve a premium Apple-style glass UI.

Please apply these EXACT steps:

1. Global Background & Ambient Blobs (App.jsx or Main Wrapper):
Instead of a flat white background, we need ambient colors behind the content to refract through the glass.

Set the main container background to bg-slate-50.

Add decorative, absolutely positioned, blurred blobs behind the content. For example: Add a div with absolute top-20 right-20 w-96 h-96 bg-purple-300/40 rounded-full mix-blend-multiply filter blur-3xl opacity-70 animate-blob and another one in bg-indigo-300/40 on the left. (Ensure overflow-hidden on the main wrapper so these don't cause horizontal scrolling).

2. Force Glassmorphism on ALL Cards:
Go through ALL components (Hero section cards, Persona cards, Competitor Table, Calculator Demo).

CRITICAL: Find and REMOVE any instance of bg-white, bg-gray-50, or solid background colors on these cards.

Replace them with this exact class string:
bg-white/40 backdrop-blur-2xl border border-white/60 shadow-xl shadow-slate-200/50 rounded-3xl

3. Fix Nav/Header Glass:
Ensure the Navbar also uses true glass: fixed top-0 w-full z-50 bg-white/50 backdrop-blur-md border-b border-white/20.

Please update the layout and all component cards to reflect this true glass effect.




-------------------------------------------------------------------------------------------------------------------


The top Navbar has a bug: clicking links doesn't update the active tab properly, and scrolling doesn't synchronize with the Navbar highlight. Also, I want a slide-like keyboard navigation (Up/Down arrow keys) to jump between sections.

Please implement these two features in App.jsx using vanilla React hooks (no external scroll libraries):

1. Scroll Synchronization (Intersection Observer):
Create an activeSection state in App.jsx.

Use a useEffect to set up an IntersectionObserver. It should observe all 12 section elements.

Set the observer rootMargin or threshold so that when a section occupies the majority of the viewport (e.g., threshold: 0.5 or rootMargin: '-20% 0px -60% 0px'), its corresponding ID updates the activeSection state.

Pass activeSection to the Navbar so the matching nav link dynamically gets the highlighted/active CSS styles, and others lose it.

2. Slide-like Keyboard Navigation (Up/Down Arrows):
Add a keydown event listener in a useEffect.

When the user presses the ArrowDown key, programmatically scroll to the next section smoothly.

When the user presses the ArrowUp key, programmatically scroll to the previous section smoothly.

Ensure you prevent default behavior (e.preventDefault()) for these specific keys so the browser doesn't jerk around.

Please rewrite the navigation logic and App.jsx setup to make this perfectly synchronized and smooth.



----------------------------------------------------------------------------------------------------------------


Let's massively upgrade the Interactive Demo (Section 11). Replace the simple calculator with a fully functional, state-driven MVP simulator of the Crowdinvesting platform using React useState.
Maintain the premium RTL Tailwind CSS Glassmorphism design (using bg-white/40, backdrop-blur-md, etc.).

Core State Management (in InteractiveDemo.jsx):
Keep track of:

view: ('selection', 'investor_list', 'investor_profile', 'contractor_dashboard', 'contractor_add').

projects: Array of objects (id, title, targetAmount, currentAmount, investorsCount, expectedROI). Pre-fill with 2 mock projects.

userInvestments: Array tracking what the retail investor has bought.

View 1: Main Selection (view: 'selection')

Display two large, beautiful glassmorphic clickable cards side-by-side:

Card 1: 'ورود به عنوان سرمایه‌گذار خرد' (Enter as Retail Investor).

Card 2: 'ورود به عنوان مجری / پیمانکار' (Enter as Contractor).

Retail Investor Flow:

View 2: Project List (investor_list): Show the projects array as cards. Each card needs a progress bar (currentAmount / targetAmount) * 100, total investors, and an input field + 'سرمایه‌گذاری سریع' (Invest) button. When clicked, it adds the simulated amount to the project's currentAmount, increments investorsCount, adds to userInvestments, and shows a success toast/alert, then redirects to Profile.

View 3: Investor Profile (investor_profile): A dashboard showing their portfolio: Total Invested Amount, list of projects they invested in, and a simulated 'Earned Profit' counter. Add a 'بازگشت به لیست پروژه‌ها' (Back to projects) button.

Contractor Flow:

View 4: Contractor Dashboard (contractor_dashboard): Show total funds raised across their projects. List the projects they own (can just be all projects for this demo) with progress bars showing how much the investors have funded. Include a primary button: 'ثبت پروژه جدید' (Add New Project).

View 5: Add Project Form (contractor_add): A form with inputs for: Project Name, Target Funding Amount (تومان), and Expected ROI (%). On submit, push this new project to the global projects state and return to the Contractor Dashboard.

UI Requirements:

Ensure every view has a 'بازگشت به منوی اصلی دمو' (Back to Demo Menu) button to reset view to 'selection'.

Use smooth transitions between state changes.

Format all currency numbers using toLocaleString() so they look like standard Toman values (e.g., 5,000,000).

Please output the entire refactored InteractiveDemo component