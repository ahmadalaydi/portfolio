/** Interface text (headings, buttons, labels) for each language. */
const en = {
  skipToContent: "Skip to content",
  tabTitle: "Software Architect",
  tabCv: "CV",
  home: "home",
  mainNav: "Main",
  mobileNav: "Mobile",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  switchLanguage: "التبديل إلى العربية",
  languageButton: "ع",
  themeLabel: "Theme",
  themeDark: "Dark",
  themeLight: "Light",

  exploreArchitecture: "Explore Architecture",
  viewCaseStudies: "View Case Studies",

  pillarsTitle: "Architectural pillars & methodology",
  pillarsLede: "How the systems are shaped before a line of infrastructure is committed.",

  blueprintsEyebrow: "Blueprints",
  architectureTitle: "System architecture & blueprints",
  architectureLede:
    "Requests pass a gateway, land on stateless .NET services, and fan out through an event bus. Redis keeps hot reads close. PostgreSQL keeps the record.",
  uptimeTarget: "Uptime target",
  throughput: "Throughput",
  patterns: "Patterns",
  patternsValue: "CQRS · Event sourcing",

  stackTitle: "Core engineering stack & ecosystem",
  stackLede: "The tools used to build, ship, and operate the systems on this site.",

  experienceTitle: "Professional experience timeline",
  current: "Current",

  deepDiveEyebrow: "Deep dive",
  deepDiveTitle: "Architectural blueprint",
  deepDiveLede:
    "The financial gateway is the reference layout. The same seams show up in the telemetry pipeline, the cache sync bus, and the monolith migration.",
  deepDive: [
    {
      title: "Ingress",
      body: "Clients hit a thin gateway. Authentication, request limits, and routing stay here so the services behind it can stay stateless.",
    },
    {
      title: "Command path",
      body: ".NET services take writes, publish facts to Kafka, and return once the event is durable. Consumers build the read models at their own pace.",
    },
    {
      title: "Read path",
      body: "Redis sits in front of the hot keys. PostgreSQL remains the system of record when the cache misses or a consumer needs to rebuild.",
    },
    {
      title: "Runtime",
      body: "Docker images ship to Kubernetes. Each service scales on its own replica count, with health checks and a budget for tail latency.",
    },
  ],

  projectsEyebrow: "Production systems",
  projectsTitle: "Featured case studies & production systems",
  projectsLede: "Patterns taken from payment, telemetry, cache, and migration work.",
  filterLabel: "Filter case studies",
  categories: "Categories",
  stack: "Stack",
  showing: (n: number, total: number) => `Showing ${n} of ${total} systems`,
  noSystems: "No systems in this view.",
  exploreDeepDive: "Explore the architectural deep dive",

  sceneCluster: "Microservices cluster",
  sceneBus: "Event bus",
  sceneCache: "Redis & distributed cache",
  sceneHitRate: "Hit rate",
  sceneStatus: ["Active", "Scalable", "Secure", "Sub-50ms"],

  contactEyebrow: "Next system",
  contactTitle: "Let's architect your next scalable system",
  contactLede: "Share a workload, a latency target, or a migration you are planning. I'll reply by email.",
  yourEmail: "Your email",
  emailPlaceholder: "Enter your email",
  message: "Message",
  messagePlaceholder: "What system are you scaling?",
  send: "Send",
  sending: "Sending…",
  copyEmail: "Copy email",
  orReach: "Or reach me directly",
  copied: "Copied",
  sent: "Thanks! Your message was sent. I'll get back to you soon.",
  errorBefore: "Couldn't send right now. Please ",
  errorLink: "email me directly",
  errorAfter: " instead.",
  mailSubject: "Architecture consult",

  footerTagline: "Built for scalability and high performance · .NET · Microservices · Cloud",

  cvEyebrow: "Curriculum vitae",
  cvExperience: "Experience",
  cvSystems: "Selected systems",
  cvStack: "Stack",
  cvContact: "Contact",
  savePdf: "Save as PDF",

  notFoundTitle: "This page is not on the map",
  notFoundLede: "The route you requested is not part of this portfolio.",
  backHome: "Back home",
};

export type Strings = typeof en;

const ar: Strings = {
  skipToContent: "انتقل إلى المحتوى",
  tabTitle: "معمارية البرمجيات",
  tabCv: "السيرة الذاتية",
  home: "الرئيسية",
  mainNav: "القائمة الرئيسية",
  mobileNav: "قائمة الجوال",
  openMenu: "فتح القائمة",
  closeMenu: "إغلاق القائمة",
  switchLanguage: "Switch to English",
  languageButton: "EN",
  themeLabel: "السمة",
  themeDark: "داكن",
  themeLight: "فاتح",

  exploreArchitecture: "استكشف المعمارية",
  viewCaseStudies: "عرض دراسات الحالة",

  pillarsTitle: "ركائز المعمارية والمنهجية",
  pillarsLede: "كيف تتشكّل الأنظمة قبل الالتزام بأي سطر من البنية التحتية.",

  blueprintsEyebrow: "المخططات",
  architectureTitle: "معمارية الأنظمة والمخططات",
  architectureLede:
    "تمر الطلبات عبر بوابة، ثم تصل إلى خدمات .NET عديمة الحالة، وتتوزع عبر ناقل أحداث. يُبقي Redis القراءات المتكررة قريبة، ويحفظ PostgreSQL السجل الدائم.",
  uptimeTarget: "هدف التوفّر",
  throughput: "الإنتاجية",
  patterns: "الأنماط",
  patternsValue: "CQRS · Event Sourcing",

  stackTitle: "التقنيات الهندسية الأساسية والمنظومة",
  stackLede: "الأدوات المستخدمة في بناء الأنظمة المعروضة هنا ونشرها وتشغيلها.",

  experienceTitle: "مسيرة الخبرة المهنية",
  current: "حالياً",

  deepDiveEyebrow: "تعمّق",
  deepDiveTitle: "المخطط المعماري",
  deepDiveLede:
    "البوابة المالية هي التصميم المرجعي. وتظهر نفس الفواصل في خط بيانات القياس، وناقل مزامنة التخزين المؤقت، وترحيل النظام الأحادي.",
  deepDive: [
    {
      title: "الإدخال",
      body: "يصل العملاء إلى بوابة خفيفة. تبقى المصادقة وحدود الطلبات والتوجيه هنا، لتبقى الخدمات خلفها عديمة الحالة.",
    },
    {
      title: "مسار الأوامر",
      body: "تستقبل خدمات .NET عمليات الكتابة، وتنشر الأحداث إلى Kafka، وتردّ بمجرد حفظ الحدث. ويبني المستهلكون نماذج القراءة بالسرعة التي تناسبهم.",
    },
    {
      title: "مسار القراءة",
      body: "يقف Redis أمام المفاتيح الأكثر طلباً، ويبقى PostgreSQL نظام السجل عند عدم وجود البيانات في الذاكرة المؤقتة أو عند الحاجة لإعادة البناء.",
    },
    {
      title: "بيئة التشغيل",
      body: "تُنشر صور Docker على Kubernetes. تتوسع كل خدمة بعدد نسخها الخاص، مع فحوصات صحة وميزانية لزمن الاستجابة الأقصى.",
    },
  ],

  projectsEyebrow: "أنظمة في بيئة الإنتاج",
  projectsTitle: "دراسات حالة مختارة وأنظمة إنتاجية",
  projectsLede: "أنماط مأخوذة من أعمال المدفوعات والقياس والتخزين المؤقت والترحيل.",
  filterLabel: "تصفية دراسات الحالة",
  categories: "التصنيفات",
  stack: "التقنيات",
  showing: (n, total) => `عرض ${n} من ${total} أنظمة`,
  noSystems: "لا توجد أنظمة في هذا العرض.",
  exploreDeepDive: "تعمّق في المخطط المعماري",

  sceneCluster: "عنقود الخدمات المصغّرة",
  sceneBus: "ناقل الأحداث",
  sceneCache: "Redis والتخزين المؤقت الموزّع",
  sceneHitRate: "نسبة الإصابة",
  sceneStatus: ["نشط", "قابل للتوسع", "آمن", "أقل من 50ms"],

  contactEyebrow: "النظام القادم",
  contactTitle: "لنصمّم معاً نظامك القادم القابل للتوسع",
  contactLede: "شاركني حِمل العمل أو هدف زمن الاستجابة أو الترحيل الذي تخطط له، وسأرد عليك عبر البريد الإلكتروني.",
  yourEmail: "بريدك الإلكتروني",
  emailPlaceholder: "أدخل بريدك الإلكتروني",
  message: "الرسالة",
  messagePlaceholder: "ما النظام الذي تعمل على توسيعه؟",
  send: "إرسال",
  sending: "جارٍ الإرسال…",
  copyEmail: "نسخ البريد",
  orReach: "أو تواصل معي مباشرة",
  copied: "تم النسخ",
  sent: "شكراً! تم إرسال رسالتك، وسأتواصل معك قريباً.",
  errorBefore: "تعذّر الإرسال حالياً. يرجى ",
  errorLink: "مراسلتي مباشرة عبر البريد",
  errorAfter: " بدلاً من ذلك.",
  mailSubject: "استشارة معمارية",

  footerTagline: "مبني للتوسع والأداء العالي · .NET · الخدمات المصغّرة · السحابة",

  cvEyebrow: "السيرة الذاتية",
  cvExperience: "الخبرات",
  cvSystems: "أنظمة مختارة",
  cvStack: "التقنيات",
  cvContact: "التواصل",
  savePdf: "حفظ كملف PDF",

  notFoundTitle: "هذه الصفحة غير موجودة على الخريطة",
  notFoundLede: "المسار الذي طلبته ليس جزءاً من هذا الموقع.",
  backHome: "العودة للرئيسية",
};

export const strings = { en, ar };
