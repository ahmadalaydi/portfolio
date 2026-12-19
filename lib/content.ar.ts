/**
 * Arabic content. Same shape as contentEn in lib/content.ts.
 * Data that doesn't change between languages (links, ids, logos, numbers,
 * tech names) is taken from the English file so it only lives in one place.
 */
import { contentEn, type Content } from "./content";

const en = contentEn;

const caseText: Record<string, { title: string; summary: string; metrics: string[] }> = {
  "financial-gateway": {
    title: "بوابة مالية قابلة للتوسع قائمة على الأحداث",
    summary:
      "خدمات مصغّرة بنمط CQRS عالية الإنتاجية تعالج أكثر من 12,000 معاملة في الثانية، مع تدفق أحداث دائم وذاكرة تخزين مؤقت أمام مسار القراءة.",
    metrics: ["التوفّر", "زمن الاستجابة p99", "طلب/ثانية", "فقدان البيانات"],
  },
  telemetry: {
    title: "منصة قياس عن بُعد وتحليلات عالية الإنتاجية",
    summary:
      "خط بيانات متدفق لقياسات التشغيل، مع gRPC عند الحافة وKafka في المنتصف وPostgreSQL لسجل قابل للاستعلام.",
    metrics: ["الإدخال", "التدفق", "التخزين"],
  },
  "cache-sync": {
    title: "مزامنة تخزين مؤقت موزّع عالية الأداء",
    summary:
      "ناقل ذاكرة موزّع يحافظ على تزامن عُقد Redis عبر gRPC ويخفّف الضغط عن مخزن البيانات الرئيسي.",
    metrics: ["زمن الاستجابة", "ناقل الذاكرة", "مسار المزامنة"],
  },
  migration: {
    title: "ترحيل إلى خدمات مصغّرة سحابية أصيلة",
    summary: "تفكيك نظام أحادي إلى خدمات قابلة للنشر باستقلالية، مصمّمة لمنصة تخدم 15 مليون مستخدم.",
    metrics: ["المستخدمون", "بيئة التشغيل", "الحدود"],
  },
};

export const contentAr: Content = {
  profile: {
    ...en.profile,
    name: "احمد العايدي",
    role: "معمارية البرمجيات والأنظمة الموزّعة",
    shortRole: ".NET / معمارية البرمجيات",
    eyebrow: "تحويل الأفكار إلى حلول قابلة للتوسع",
    summary:
      "أبني تطبيقات مؤسسية عالية الإنتاجية ومتحمّلة للأعطال. متخصص في معمارية الخدمات المصغّرة، والأنظمة القائمة على الأحداث، والحوسبة عالية الأداء، والنشر السحابي على Kubernetes.",
    location: "متاح لاستشارات المعمارية البرمجية",
  },
  nav: en.nav.map((item, i) => ({
    ...item,
    label: ["الرئيسية", "المعمارية", "المشاريع", "التقنيات", "الخبرات", "تواصل"][i],
  })),
  heroStats: en.heroStats.map((s, i) => ({
    ...s,
    label: ["التوفّر", "زمن الاستجابة", "طلب/يوم"][i],
  })),
  heroTags: [".NET", "الخدمات المصغّرة", "الأنظمة الموزّعة", "سحابي أصيل", "تحسين الأداء"],
  pillars: en.pillars.map((p, i) => ({
    ...p,
    ...[
      {
        title: "المعمارية الموزّعة",
        body: "تقسيم الأحمال إلى خدمات باستخدام CQRS وEvent Sourcing ليتوسع كل مسار بشكل مستقل.",
      },
      {
        title: "السحابة والتنسيق",
        body: "تغليف الخدمات بـ Docker وتشغيلها على Kubernetes لإصدارات متكررة وعالية التوفّر.",
      },
      {
        title: "الأداء العالي",
        body: "خفض زمن الاستجابة عبر التخزين المؤقت والرسائل غير المتزامنة والتصميم الدقيق لمسار الطلبات الحرج.",
      },
      {
        title: "أمان المؤسسات",
        body: "هوية خدمات بمبدأ انعدام الثقة، وتشفير أثناء النقل والتخزين، وإعدادات تشغيل محكمة.",
      },
    ][i],
  })),
  blueprintNodes: en.blueprintNodes.map((n, i) => ({
    ...n,
    ...[
      { title: "بوابة API", detail: "المصادقة والتوجيه والتحكم بالضغط" },
      { title: "ناقل الأحداث", detail: "Kafka لتوزيع دائم للأحداث" },
      { title: "الخدمات المصغّرة", detail: "خدمات \u2066.NET\u2069 على Kubernetes" },
      { title: "التخزين المؤقت الموزّع", detail: "Redis للقراءات المتكررة" },
      { title: "نظام السجل", detail: "PostgreSQL للحالة الدائمة" },
    ][i],
  })),
  filters: en.filters.map((f) => ({
    ...f,
    label: {
      all: "كل الأنظمة",
      "distributed-net": ".NET الموزّعة",
      microservices: "الخدمات المصغّرة",
      "event-driven": "قائمة على الأحداث",
      "cloud-native": "سحابي أصيل",
      performance: "الأداء",
    }[f.id],
  })),
  caseStudies: en.caseStudies.map((s) => {
    const t = caseText[s.id];
    return {
      ...s,
      title: t.title,
      summary: t.summary,
      metrics: s.metrics.map((m, i) => ({
        // Words like "Zero" read better translated; other values are names/numbers.
        value: m.value === "Zero" ? "صفر" : m.value,
        label: t.metrics[i],
      })),
    };
  }),
  stackGroups: en.stackGroups.map((g, i) => ({
    ...g,
    title: ["الخلفية واللغة", "الرسائل الموزّعة", "البنية التحتية والحاويات", "التخزين والتخزين المؤقت"][i],
  })),
  principles: ["CQRS", "Event Sourcing", "التصميم الموجّه بالمجال (DDD)"],
  milestones: en.milestones.map((m, i) => ({
    ...m,
    ...[
      {
        title: "خبير معمارية الأنظمة الموزّعة",
        body: "تصميم منصات الخدمات المصغّرة الأساسية، وتوسيع أنظمة المراسلة الموزّعة للتطبيقات العاملة على الحاويات.",
      },
      {
        title: "مهندس برمجيات أول \u2066.NET\u2069",
        body: "نقل الأنظمة المتكاملة (Monolith) إلى خدمات مصغّرة سحابية، وتحسين أداء واجهات API لتقليل زمن الاستجابة.",
      },
      {
        title: "مهندس برمجيات — الأنظمة الخلفية",
        body: "بناء خدمات خلفية للمؤسسات باستخدام \u2066.NET\u2069، وتطوير طبقات الوصول إلى البيانات والتخزين المؤقت لعمليات القراءة الكثيفة.",
      },
    ][i],
  })),
};
