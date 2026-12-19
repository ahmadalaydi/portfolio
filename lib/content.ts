/**
 * Edit this file before you publish.
 * Swap the example email and social links for your real ones.
 */

export const profile = {
  name: "Ahmad Alaydi",
  role: "Senior Software Architect & Distributed Systems Engineer",
  shortRole: ".NET / Architect",
  eyebrow: "Turning ideas into scalable solutions",
  summary:
    "Building high-throughput, fault-tolerant enterprise applications. Specializing in microservices architecture, event-driven systems, high-performance computing, and Kubernetes cloud deployments.",
  email: "ahmad.alaydi.01@gmail.com",
  github: "https://github.com/",
  linkedin: "https://www.linkedin.com/in/ahmad-alaydi",
  location: "Available for architecture consulting",
};

export const nav = [
  { href: "/#top", label: "Home" },
  { href: "/#architecture", label: "Architecture" },
  { href: "/#projects", label: "Projects" },
  { href: "/#stack", label: "Stack" },
  { href: "/#experience", label: "Experience" },
  { href: "/#contact", label: "Contact" },
];

export const heroStats = [
  { value: "99.99%", label: "Uptime" },
  { value: "< 45ms", label: "Latency" },
  { value: "100M+", label: "Requests/Day" },
];

export const heroTags = [
  ".NET",
  "Microservices",
  "Distributed Systems",
  "Cloud-Native",
  "Performance Optimization",
];

export type PillarIcon = "nodes" | "cloud" | "chart" | "shield";

export const pillars: { title: string; body: string; icon: PillarIcon }[] = [
  {
    title: "Distributed Architecture",
    body: "Split workloads into services with CQRS and event sourcing so each path can scale on its own.",
    icon: "nodes",
  },
  {
    title: "Cloud & Orchestration",
    body: "Package services with Docker and run them on Kubernetes for repeatable, highly available releases.",
    icon: "cloud",
  },
  {
    title: "High Performance",
    body: "Cut latency with caching, async messaging, and careful design on the request hot path.",
    icon: "chart",
  },
  {
    title: "Enterprise Security",
    body: "Zero-trust service identity, encryption in transit and at rest, and tight runtime defaults.",
    icon: "shield",
  },
];

export const blueprintNodes = [
  { title: "API Gateway", detail: "Auth, routing, and backpressure" },
  { title: "Event Bus", detail: "Kafka for durable fan-out" },
  { title: "Microservices", detail: ".NET services on Kubernetes" },
  { title: "Distributed Cache", detail: "Redis for hot reads" },
  { title: "System of Record", detail: "PostgreSQL for durable state" },
];

export type FilterId = "all" | "distributed-net" | "microservices" | "event-driven" | "cloud-native" | "performance";

export const filters: { id: FilterId; label: string }[] = [
  { id: "all", label: "All Systems" },
  { id: "distributed-net", label: "Distributed .NET" },
  { id: "microservices", label: "Microservices" },
  { id: "event-driven", label: "Event-Driven" },
  { id: "cloud-native", label: "Cloud-Native" },
  { id: "performance", label: "Performance" },
];

export type CaseStudy = {
  id: string;
  title: string;
  summary: string;
  categories: Exclude<FilterId, "all">[];
  featured: boolean;
  visual: "gateway" | "telemetry" | "cache" | "migration";
  metrics: { value: string; label: string }[];
  stack: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    id: "financial-gateway",
    title: "Scalable Event-Driven Financial Gateway",
    summary:
      "High-throughput CQRS microservices processing 12,000+ transactions per second, with a durable event stream and a cache in front of the read path.",
    categories: ["distributed-net", "microservices", "event-driven", "cloud-native", "performance"],
    featured: true,
    visual: "gateway",
    metrics: [
      { value: "99.998%", label: "Uptime" },
      { value: "38ms", label: "p99 Latency" },
      { value: "12K", label: "Req/Sec" },
      { value: "Zero", label: "Data Loss" },
    ],
    stack: [".NET", "C#", "Kafka", "Kubernetes", "PostgreSQL", "Redis", "Docker"],
  },
  {
    id: "telemetry",
    title: "High-Throughput Telemetry & Analytics Platform",
    summary:
      "Streaming pipeline for operational telemetry, with gRPC at the edge, Kafka in the middle, and PostgreSQL for queryable history.",
    categories: ["distributed-net", "event-driven", "performance"],
    featured: true,
    visual: "telemetry",
    metrics: [
      { value: "gRPC", label: "Ingress" },
      { value: "Kafka", label: "Stream" },
      { value: "PostgreSQL", label: "Store" },
    ],
    stack: ["gRPC", "Kafka", "PostgreSQL", ".NET"],
  },
  {
    id: "cache-sync",
    title: "High-Performance Distributed Cache Sync",
    summary:
      "A distributed memory bus that keeps Redis nodes aligned over gRPC and takes pressure off the primary data store.",
    categories: ["microservices", "performance", "distributed-net"],
    featured: false,
    visual: "cache",
    metrics: [
      { value: "-65%", label: "Latency" },
      { value: "Redis", label: "Memory bus" },
      { value: "gRPC", label: "Sync path" },
    ],
    stack: ["Redis", "gRPC", ".NET"],
  },
  {
    id: "migration",
    title: "Cloud-Native Microservices Migration",
    summary:
      "A monolith broken into independently deployable services, shaped for a platform serving 15M users.",
    categories: ["cloud-native", "microservices", "distributed-net"],
    featured: false,
    visual: "migration",
    metrics: [
      { value: "15M", label: "Users" },
      { value: "K8s", label: "Runtime" },
      { value: "DDD", label: "Boundaries" },
    ],
    stack: [".NET", "Docker", "Kubernetes", "Azure"],
  },
];

export const stackGroups = [
  {
    title: "Back-End & Language",
    items: [
      { name: ".NET", icon: "dotnetcore/dotnetcore-original", mark: ".NET", color: "#512bd4" },
      { name: "C#", icon: "csharp/csharp-original", mark: "C#", color: "#9b4dca" },
      { name: "ASP.NET Core", icon: "dot-net/dot-net-original", mark: "ASP", color: "#3d2f86" },
      { name: "EF Core", icon: "dotnetcore/dotnetcore-original", mark: "EF", color: "#6e56cf" },
      { name: "gRPC", icon: "grpc/grpc-original", tile: "#244b5a", mark: "g", color: "#244b5a" },
    ],
  },
  {
    title: "Distributed Messaging",
    items: [
      { name: "Apache Kafka", icon: "apachekafka/apachekafka-original", mark: "K", color: "#1f2933" },
      { name: "RabbitMQ", icon: "rabbitmq/rabbitmq-original", mark: "RQ", color: "#ff6600" },
      { name: "MassTransit", icon: "/logos/masstransit.png", mark: "MT", color: "#1f8a4c" },
      { name: "Polly", icon: "/logos/polly.png", mark: "Py", color: "#e0442b" },
    ],
  },
  {
    title: "Infrastructure & Containers",
    items: [
      { name: "Docker", icon: "docker/docker-original", mark: "D", color: "#2496ed" },
      { name: "Kubernetes", icon: "kubernetes/kubernetes-original", mark: "K8s", color: "#326ce5" },
      { name: "Azure", icon: "azure/azure-original", mark: "Az", color: "#0078d4" },
      { name: "AWS", icon: "amazonwebservices/amazonwebservices-original", mark: "aws", color: "#f90" },
      { name: "Terraform", icon: "terraform/terraform-original", mark: "Tf", color: "#7b42bc" },
    ],
  },
  {
    title: "Persistence & Caching",
    items: [
      { name: "Redis", icon: "redis/redis-original", mark: "Re", color: "#d82c20" },
      { name: "PostgreSQL", icon: "postgresql/postgresql-original", mark: "Pg", color: "#336791" },
      { name: "SQL Server", icon: "microsoftsqlserver/microsoftsqlserver-original", mark: "SQL", color: "#cc2927" },
      { name: "Elasticsearch", icon: "elasticsearch/elasticsearch-original", mark: "ES", color: "#00bfb3" },
      { name: "MongoDB", icon: "mongodb/mongodb-original", mark: "Mg", color: "#00ed64" },
    ],
  },
];

export const principles = ["CQRS", "Event Sourcing", "Domain-Driven Design"];

export const milestones = [
  {
    title: "Senior Distributed Systems Architect",
    current: true,
    body: "Designing core microservices platforms, and scaling distributed messaging across containerized workloads.",
  },
  {
    title: "Lead .NET Software Engineer",
    current: false,
    body: "Migrated monolithic platforms to cloud-native microservices and tightened low-latency APIs.",
  },
  {
    title: "Software Engineer — Backend Architecture",
    current: false,
    body: "Built enterprise .NET backend services, data access layers, and caching in front of busy read models.",
  },
];

export type StackItem = { name: string; icon?: string; tile?: string; mark: string; color: string };

/** Everything the page shows, for one language. lib/content.ar.ts mirrors this shape. */
export const contentEn = {
  profile,
  nav,
  heroStats,
  heroTags,
  pillars,
  blueprintNodes,
  filters,
  caseStudies,
  stackGroups: stackGroups as { title: string; items: StackItem[] }[],
  principles,
  milestones,
};

export type Content = typeof contentEn;
