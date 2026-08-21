import React, { useState, useEffect, useCallback, useMemo } from "react";
import {
  GitBranch,
  LayoutDashboard,
  NotebookPen,
  ListChecks,
  ChevronDown,
  Check,
  Plus,
  Trash2,
  Pencil,
  X,
  Menu,
  Lock,
  Circle,
  CheckCircle2,
  CircleDot,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/*  Data                                                               */
/* ------------------------------------------------------------------ */

const ROADMAPS = {
  devops: {
    label: "DevOps",
    tagline: "Linux to Kubernetes, in ten stages.",
    active: true,
    steps: [
      {
        id: "s1",
        title: "Linux Fundamentals",
        items: [
          "CLI (Bash)",
          "Process & permissions: ps, kill, chmod",
          "Package management: apt, yum",
          "Text editors: vim",
        ],
      },
      {
        id: "s2",
        title: "Networking & Security",
        items: [
          "OSI & TCP/IP models",
          "Protocols: HTTP, HTTPS, SSH, etc.",
          "IP addresses, subnetting, DNS",
          "Diagnosing network issues",
          "Firewalls & proxy servers",
          "Load balancers & caching servers",
        ],
      },
      {
        id: "s3",
        title: "Scripting",
        subtitle: "Python, Ruby, or Go",
        items: [
          "Syntax & fundamentals",
          "Useful libraries",
          "File handling",
          "Writing automation scripts",
        ],
      },
      {
        id: "s4",
        title: "Version Control",
        subtitle: "Git",
        items: [
          "Core commands: init, clone, add, commit, push, pull",
          "Branching",
          "Merging & conflict resolution",
          "Working with remote repositories",
        ],
      },
      {
        id: "s5",
        title: "Cloud",
        subtitle: "AWS, Azure, or GCP",
        items: [
          "Configure & manage servers & data (EC2, S3, RDS)",
          "Manage users, groups & roles (IAM)",
          "Set up isolated networks (VPC)",
        ],
      },
      {
        id: "s6",
        title: "Microservices & Containers",
        subtitle: "Docker",
        items: [
          "Virtualization vs. containerization",
          "Docker images & managing containers",
          "Core commands: run, ps, build",
          "Writing Dockerfiles",
          "Using Docker Compose",
        ],
      },
      {
        id: "s7",
        title: "CI/CD",
        subtitle: "Jenkins, GitHub Actions, GitLab CI, CircleCI, Travis CI",
        items: [
          "Pick a CI/CD tool",
          "Build a pipeline for a real project",
          "Automate tests on push",
          "Automate deploys on merge",
        ],
      },
      {
        id: "s8",
        title: "Infrastructure as Code",
        items: [
          "Provisioning with Terraform (alt: Pulumi)",
          "Configuration with Ansible (alt: Puppet, Chef)",
        ],
      },
      {
        id: "s9",
        title: "Orchestration & Management",
        subtitle: "Kubernetes",
        items: [
          "Creating & managing K8s clusters",
          "Deploying applications on K8s",
          "Core commands: apply, get, delete",
        ],
      },
      {
        id: "s10",
        title: "Monitoring & Logging",
        subtitle: "Prometheus, Grafana (alt: ELK, Fluentd, CloudWatch)",
        items: [
          "Set up metrics collection",
          "Build dashboards",
          "Set up alerting",
          "Centralize logs",
        ],
      },
    ],
  },
  systemDesign: {
    label: "System Design",
    tagline: "Frontend & backend system design.",
    active: true,
    steps: [
      {
        id: "s1",
        title: "Foundations",
        items: [
          "Client-server model",
          "How the internet works: DNS, HTTP/HTTPS, TCP/IP",
          "APIs: REST, GraphQL, gRPC",
          "Latency vs. bandwidth",
        ],
      },
      {
        id: "s2",
        title: "Core Backend Building Blocks",
        items: [
          "Load balancers (round robin, least connections)",
          "SQL vs. NoSQL databases",
          "Indexing, normalization vs. denormalization",
          "Caching (Redis, Memcached) & invalidation strategies",
          "API design: versioning, pagination, rate limiting",
        ],
      },
      {
        id: "s3",
        title: "Scaling Concepts",
        items: [
          "Vertical vs. horizontal scaling",
          "Database replication (master-slave, master-master)",
          "Database sharding & partitioning",
          "CAP theorem",
          "Consistent hashing",
        ],
      },
      {
        id: "s4",
        title: "Communication Patterns",
        subtitle: "Kafka, RabbitMQ, SQS",
        items: [
          "Message queues",
          "Pub/Sub systems",
          "Synchronous vs. asynchronous processing",
          "Webhooks vs. polling",
        ],
      },
      {
        id: "s5",
        title: "Reliability & Scale",
        items: [
          "Microservices vs. monolith",
          "Service discovery",
          "Circuit breakers, retries, timeouts",
          "Rate limiting algorithms (token bucket, leaky bucket)",
          "Idempotency",
          "CDNs & edge caching",
        ],
      },
      {
        id: "s6",
        title: "Storage Deep Dive",
        items: [
          "SQL internals: transactions, ACID, isolation levels",
          "NoSQL types: document, key-value, wide-column, graph",
          "Object storage (S3-like) for files/blobs",
          "Search systems (Elasticsearch)",
        ],
      },
      {
        id: "s7",
        title: "Frontend Architecture",
        items: [
          "Component architecture & composition",
          "State management: local vs. global",
          "Rendering strategies: CSR, SSR, SSG, ISR",
        ],
      },
      {
        id: "s8",
        title: "Frontend Performance",
        items: [
          "Bundle size optimization, code splitting, lazy loading",
          "Caching: browser cache, service workers",
          "Critical rendering path & Core Web Vitals (LCP, FID, CLS)",
          "List virtualization",
        ],
      },
      {
        id: "s9",
        title: "Frontend Architecture Patterns",
        items: [
          "Micro-frontends",
          "Design systems & component libraries",
          "Monorepo vs. polyrepo",
          "Data fetching & caching (React Query, SWR)",
          "Auth flows: JWT, OAuth, sessions",
        ],
      },
      {
        id: "s10",
        title: "Practice: Design Real Systems",
        items: [
          "Backend: URL shortener, rate limiter, Twitter feed, Uber, WhatsApp",
          "Frontend: news feed, autocomplete, chat UI, infinite scroll",
          "Use a framework: requirements → estimation → high-level design → deep dive → bottlenecks",
        ],
      },
    ],
  },
  aiEngineering: {
    label: "AI Engineering",
    tagline: "Applied AI & LLM engineering.",
    active: true,
    steps: [
      {
        id: "s1",
        title: "Foundations",
        items: [
          "Python fundamentals & data structures",
          "Linear algebra, probability & stats basics",
          "How neural networks work (high level)",
          "Tokens, embeddings & vector representations",
        ],
      },
      {
        id: "s2",
        title: "LLM Fundamentals",
        items: [
          "Transformer architecture (attention, at a conceptual level)",
          "Pretraining vs. fine-tuning vs. inference",
          "Context windows & tokenization",
          "Model families: GPT, Claude, Llama, Gemini",
          "Understanding model limitations & hallucination",
        ],
      },
      {
        id: "s3",
        title: "Prompt Engineering",
        items: [
          "Zero-shot, few-shot & chain-of-thought prompting",
          "System prompts vs. user prompts",
          "Structured outputs (JSON mode, XML tags)",
          "Prompt versioning & testing",
        ],
      },
      {
        id: "s4",
        title: "Working with LLM APIs",
        subtitle: "OpenAI, Anthropic, Google APIs",
        items: [
          "API basics: messages, roles, streaming",
          "Function calling / tool use",
          "Handling rate limits, retries & errors",
          "Cost & token usage optimization",
        ],
      },
      {
        id: "s5",
        title: "Retrieval-Augmented Generation (RAG)",
        items: [
          "Embeddings & vector databases (Pinecone, Chroma, Weaviate)",
          "Chunking strategies",
          "Semantic search & similarity",
          "Building a basic RAG pipeline",
          "Evaluating retrieval quality",
        ],
      },
      {
        id: "s6",
        title: "Agents & Tool Use",
        items: [
          "Agent loops: plan, act, observe",
          "Tool/function calling design",
          "Multi-step reasoning & task decomposition",
          "Frameworks: LangChain, LlamaIndex, CrewAI",
          "Multi-agent orchestration",
        ],
      },
      {
        id: "s7",
        title: "Fine-Tuning & Customization",
        items: [
          "When to fine-tune vs. prompt vs. RAG",
          "Supervised fine-tuning (SFT)",
          "LoRA & parameter-efficient fine-tuning",
          "Dataset preparation & curation",
          "RLHF / preference tuning (conceptual)",
        ],
      },
      {
        id: "s8",
        title: "Evaluation & Testing",
        items: [
          "Building eval datasets",
          "Automated evals (LLM-as-judge)",
          "Human-in-the-loop evaluation",
          "Regression testing prompts & models",
          "Benchmarking (accuracy, latency, cost)",
        ],
      },
      {
        id: "s9",
        title: "Production & MLOps for LLMs",
        items: [
          "Observability & tracing (LangSmith, Langfuse)",
          "Caching & latency optimization",
          "Guardrails & content moderation",
          "Prompt injection & security risks",
          "Versioning models, prompts & pipelines",
        ],
      },
      {
        id: "s10",
        title: "Practice: Build Real Projects",
        items: [
          "RAG-based Q&A over a document set",
          "AI coding assistant / agent with tool use",
          "Chatbot with memory & context management",
          "Multi-agent workflow automation",
          "Deploy an LLM app end-to-end (API + frontend)",
        ],
      },
    ],
  },
};

const NOTE_TAGS = [
  { id: "devops", label: "DevOps" },
  { id: "systemDesign", label: "System Design" },
  { id: "aiEngineering", label: "AI Engineering" },
  { id: "general", label: "General" },
];

const TAG_STYLE = {
  devops: "bg-amber-400/10 text-amber-300 border-amber-400/30",
  systemDesign: "bg-sky-400/10 text-sky-300 border-sky-400/30",
  aiEngineering: "bg-violet-400/10 text-violet-300 border-violet-400/30",
  general: "bg-slate-400/10 text-slate-300 border-slate-400/30",
};

const uid = () => Math.random().toString(36).slice(2, 10);

/* ------------------------------------------------------------------ */
/*  Storage helpers                                                    */
/* ------------------------------------------------------------------ */

async function loadKey(key, fallback) {
  try {
    const res = await window.storage.get(key, false);
    return res ? JSON.parse(res.value) : fallback;
  } catch {
    return fallback;
  }
}

async function saveKey(key, value) {
  try {
    await window.storage.set(key, JSON.stringify(value), false);
  } catch {
    /* best-effort */
  }
}

/* ------------------------------------------------------------------ */
/*  Root App                                                           */
/* ------------------------------------------------------------------ */

export default function App() {
  const [view, setView] = useState("dashboard");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  const [progress, setProgress] = useState({});
  const [notes, setNotes] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      const [p, n, t] = await Promise.all([
        loadKey("roadmap-progress", {}),
        loadKey("notes", []),
        loadKey("checklist", []),
      ]);
      setProgress(p);
      setNotes(n);
      setTasks(t);
      setReady(true);
    })();
  }, []);

  const toggleItem = useCallback((roadmapKey, stepId, itemIndex) => {
    setProgress((prev) => {
      const roadmapProg = { ...(prev[roadmapKey] || {}) };
      const stepProg = [...(roadmapProg[stepId] || [])];
      stepProg[itemIndex] = !stepProg[itemIndex];
      roadmapProg[stepId] = stepProg;
      const next = { ...prev, [roadmapKey]: roadmapProg };
      saveKey("roadmap-progress", next);
      return next;
    });
  }, []);

  const upsertNote = useCallback((note) => {
    setNotes((prev) => {
      const exists = prev.some((n) => n.id === note.id);
      const next = exists
        ? prev.map((n) => (n.id === note.id ? note : n))
        : [note, ...prev];
      saveKey("notes", next);
      return next;
    });
  }, []);

  const deleteNote = useCallback((id) => {
    setNotes((prev) => {
      const next = prev.filter((n) => n.id !== id);
      saveKey("notes", next);
      return next;
    });
  }, []);

  const addTask = useCallback((text) => {
    setTasks((prev) => {
      const next = [
        { id: uid(), text, done: false, createdAt: Date.now() },
        ...prev,
      ];
      saveKey("checklist", next);
      return next;
    });
  }, []);

  const toggleTask = useCallback((id) => {
    setTasks((prev) => {
      const next = prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
      saveKey("checklist", next);
      return next;
    });
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((prev) => {
      const next = prev.filter((t) => t.id !== id);
      saveKey("checklist", next);
      return next;
    });
  }, []);

  const stats = useMemo(
    () => computeStats(progress, notes, tasks),
    [progress, notes, tasks],
  );

  const navItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "roadmap", label: "Roadmaps", icon: GitBranch },
    { id: "notes", label: "Notes", icon: NotebookPen },
    { id: "checklist", label: "Checklist", icon: ListChecks },
  ];

  return (
    <div className="min-h-screen montserrat w-full bg-slate-950 text-slate-100 flex">
      {/* Mobile top bar */}
      <div className="md:hidden montserrat fixed top-0 left-0 right-0 h-14 bg-slate-950/95 backdrop-blur border-b border-slate-800 flex items-center justify-between px-4 z-30">
        <div className="flex items-center gap-2">
          <GitBranch className="w-5 h-5 text-amber-400" />
          <span className="font-display font-bold tracking-tight">STAGES</span>
        </div>
        <button
          onClick={() => setMobileNavOpen((v) => !v)}
          className="p-2 rounded-lg text-slate-300 hover:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-amber-400"
          aria-label="Toggle navigation"
        >
          {mobileNavOpen ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {/* Sidebar */}
      <aside
        className={`
          fixed md:static top-14 md:top-0 montserrat left-0 h-[calc(100vh-56px)] md:h-screen w-64
          bg-slate-900/60 border-r border-slate-800 flex-col z-20
          ${mobileNavOpen ? "flex" : "hidden"} md:flex
        `}
      >
        <div className="hidden md:flex items-center montserrat gap-2 px-6 h-16 border-b border-slate-800">
          <GitBranch className="w-5 h-5 text-amber-400" />
          <span className="font-display font-bold tracking-tight text-lg">
            STAGES
          </span>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 montserrat">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = view === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setView(item.id);
                  setMobileNavOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium font-body transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400
                  ${
                    isActive
                      ? "bg-amber-400/10 text-amber-300 border border-amber-400/20"
                      : "text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 border border-transparent"
                  }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="px-6 py-4 border-t border-slate-800">
          <p className="text-xs text-slate-500 font-body">
            Full-stack &rarr; DevOps &rarr; Systems &rarr; AI
          </p>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 min-w-0 pt-14 md:pt-0">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-8 md:py-10">
          {!ready ? (
            <div className="text-slate-500 font-body text-sm">
              Loading your workspace…
            </div>
          ) : (
            <>
              {view === "dashboard" && (
                <Dashboard stats={stats} setView={setView} />
              )}
              {view === "roadmap" && (
                <RoadmapView progress={progress} toggleItem={toggleItem} />
              )}
              {view === "notes" && (
                <NotesView
                  notes={notes}
                  upsertNote={upsertNote}
                  deleteNote={deleteNote}
                />
              )}
              {view === "checklist" && (
                <ChecklistView
                  tasks={tasks}
                  addTask={addTask}
                  toggleTask={toggleTask}
                  deleteTask={deleteTask}
                />
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Stats                                                               */
/* ------------------------------------------------------------------ */

function computeStats(progress, notes, tasks) {
  const devSteps = ROADMAPS.devops.steps;
  let done = 0;
  let total = 0;
  let currentStep = null;

  for (const step of devSteps) {
    const stepProg = (progress.devops && progress.devops[step.id]) || [];
    const stepDone = step.items.filter((_, i) => stepProg[i]).length;
    done += stepDone;
    total += step.items.length;
    if (!currentStep && stepDone < step.items.length) {
      currentStep = step;
    }
  }

  const pct = total ? Math.round((done / total) * 100) : 0;
  const pendingTasks = tasks.filter((t) => !t.done).length;

  return {
    pct,
    done,
    total,
    currentStep,
    noteCount: notes.length,
    pendingTasks,
    doneTasks: tasks.length - pendingTasks,
  };
}

/* ------------------------------------------------------------------ */
/*  Dashboard                                                           */
/* ------------------------------------------------------------------ */

function ProgressRing({ pct, size = 128, stroke = 10 }) {
  const r = (size - stroke) / 2;
  const c = 2 * Math.PI * r;
  const offset = c - (pct / 100) * c;
  return (
    <svg width={size} height={size} className="-rotate-90">
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke="currentColor"
        strokeWidth={stroke}
        fill="none"
        className="text-slate-800"
      />
      <circle
        cx={size / 2}
        cy={size / 2}
        r={r}
        stroke="currentColor"
        strokeWidth={stroke}
        fill="none"
        strokeDasharray={c}
        strokeDashoffset={offset}
        strokeLinecap="round"
        className="text-amber-400 transition-all duration-700 ease-out"
      />
    </svg>
  );
}

function Dashboard({ stats, setView }) {
  const hour = new Date().getHours();
  const greeting =
    hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  return (
    <div className="space-y-8">
      <div>
        <p className="text-slate-500 font-body text-sm mb-1">{greeting}</p>
        <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-50">
          Here's where your pipeline stands.
        </h1>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Progress ring card */}
        <div className="sm:col-span-1 bg-slate-900/60 border border-slate-800 rounded-2xl p-6 flex flex-col items-center justify-center gap-3">
          <div className="relative flex items-center justify-center">
            <ProgressRing pct={stats.pct} />
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-mono text-2xl font-semibold text-slate-50">
                {stats.pct}%
              </span>
              <span className="text-[11px] text-slate-500 font-body">
                DevOps
              </span>
            </div>
          </div>
          <p className="text-xs text-slate-500 font-body font-mono">
            {stats.done}/{stats.total} tasks cleared
          </p>
        </div>

        {/* Stat cards */}
        <div className="sm:col-span-2 grid grid-cols-1 xs:grid-cols-2 gap-4">
          <StatCard
            label="Current stage"
            value={stats.currentStep ? stats.currentStep.title : "All clear"}
            hint={
              stats.currentStep ? "next up in DevOps" : "every stage complete"
            }
            onClick={() => setView("roadmap")}
          />
          <StatCard
            label="Notes written"
            value={stats.noteCount}
            hint="across all topics"
            onClick={() => setView("notes")}
          />
          <StatCard
            label="Tasks pending"
            value={stats.pendingTasks}
            hint={`${stats.doneTasks} completed`}
            onClick={() => setView("checklist")}
          />
          <StatCard
            label="Roadmaps"
            value="1 active"
            hint="System design & AI queued"
            onClick={() => setView("roadmap")}
          />
        </div>
      </div>

      <div>
        <button
          onClick={() => setView("roadmap")}
          className="group w-full text-left bg-slate-900/60 border border-slate-800 rounded-2xl p-6 hover:border-amber-400/40 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-display font-semibold text-slate-100">
              DevOps pipeline
            </h2>
            <span className="text-xs text-amber-300 font-body group-hover:underline">
              View full roadmap &rarr;
            </span>
          </div>
          <div className="flex items-center gap-1.5 flex-wrap">
            {ROADMAPS.devops.steps.map((step, i) => {
              const isCurrent =
                stats.currentStep && stats.currentStep.id === step.id;
              const isPast = stats.currentStep
                ? i <
                  ROADMAPS.devops.steps.findIndex(
                    (s) => s.id === stats.currentStep.id,
                  )
                : true;
              return (
                <div
                  key={step.id}
                  className={`h-2 flex-1 min-w-[16px] rounded-full ${
                    isPast
                      ? "bg-emerald-400"
                      : isCurrent
                        ? "bg-amber-400"
                        : "bg-slate-800"
                  }`}
                  title={step.title}
                />
              );
            })}
          </div>
        </button>
      </div>
    </div>
  );
}

function StatCard({ label, value, hint, onClick }) {
  return (
    <button
      onClick={onClick}
      className="text-left bg-slate-900/60 border border-slate-800 rounded-2xl p-5 hover:border-slate-700 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400"
    >
      <p className="text-xs text-slate-500 font-body mb-2">{label}</p>
      <p className="font-display text-xl font-semibold text-slate-50 truncate">
        {value}
      </p>
      <p className="text-xs text-slate-500 font-body mt-1">{hint}</p>
    </button>
  );
}

/* ------------------------------------------------------------------ */
/*  Roadmap view                                                        */
/* ------------------------------------------------------------------ */

function RoadmapView({ progress, toggleItem }) {
  const [category, setCategory] = useState("devops");
  const [openStep, setOpenStep] = useState("s1");

  const roadmap = ROADMAPS[category];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-50 mb-1">
          Roadmaps
        </h1>
        <p className="text-slate-500 font-body text-sm">
          Track each stage as you complete it. Progress is saved automatically.
        </p>
      </div>

      <div className="flex gap-2 flex-wrap">
        {Object.entries(ROADMAPS).map(([key, r]) => (
          <button
            key={key}
            onClick={() => setCategory(key)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium font-body border transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400
              ${
                category === key
                  ? "bg-amber-400/10 text-amber-300 border-amber-400/30"
                  : "bg-slate-900/60 text-slate-400 border-slate-800 hover:text-slate-200"
              }`}
          >
            {!r.active && <Lock className="w-3.5 h-3.5" />}
            {r.label}
          </button>
        ))}
      </div>

      {!roadmap.active ? (
        <div className="bg-slate-900/60 border border-dashed border-slate-800 rounded-2xl p-10 text-center">
          <Lock className="w-6 h-6 text-slate-600 mx-auto mb-3" />
          <p className="font-display font-semibold text-slate-200 mb-1">
            {roadmap.label} roadmap hasn't been added yet
          </p>
          <p className="text-sm text-slate-500 font-body">
            {roadmap.tagline} Come back and drop the stages in when you're ready
            to map it out.
          </p>
        </div>
      ) : (
        <div className="relative">
          {/* connector line */}
          <div className="absolute left-[19px] top-6 bottom-6 w-px bg-slate-800" />
          <div className="space-y-3">
            {roadmap.steps.map((step, index) => {
              const stepProg =
                (progress[category] && progress[category][step.id]) || [];
              const doneCount = step.items.filter((_, i) => stepProg[i]).length;
              const total = step.items.length;
              const isComplete = doneCount === total;
              const isStarted = doneCount > 0 && !isComplete;
              const isOpen = openStep === step.id;

              return (
                <div key={step.id} className="relative pl-12">
                  {/* node */}
                  <div className="absolute left-0 top-3.5 z-10">
                    {isComplete ? (
                      <CheckCircle2 className="w-10 h-10 text-emerald-400 bg-slate-950 rounded-full" />
                    ) : isStarted ? (
                      <CircleDot className="w-10 h-10 text-amber-400 bg-slate-950 rounded-full motion-safe:animate-pulse" />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-slate-900 border-2 border-slate-800 flex items-center justify-center">
                        <span className="font-mono text-xs text-slate-500">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                      </div>
                    )}
                  </div>

                  <div
                    className={`bg-slate-900/60 border rounded-2xl overflow-hidden transition-colors ${
                      isOpen ? "border-slate-700" : "border-slate-800"
                    }`}
                  >
                    <button
                      onClick={() => setOpenStep(isOpen ? null : step.id)}
                      className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left focus:outline-none"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono text-[11px] text-slate-500">
                            STAGE {String(index + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={`text-[11px] font-mono px-1.5 py-0.5 rounded ${
                              isComplete
                                ? "bg-emerald-400/10 text-emerald-300"
                                : isStarted
                                  ? "bg-amber-400/10 text-amber-300"
                                  : "bg-slate-800 text-slate-500"
                            }`}
                          >
                            {isComplete
                              ? "done"
                              : isStarted
                                ? "running"
                                : "queued"}
                          </span>
                        </div>
                        <h3 className="font-display font-semibold text-slate-100 mt-1">
                          {step.title}
                        </h3>
                        {step.subtitle && (
                          <p className="text-xs text-slate-500 font-body mt-0.5">
                            {step.subtitle}
                          </p>
                        )}
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="text-xs font-mono text-slate-500 hidden sm:block">
                          {doneCount}/{total}
                        </span>
                        <ChevronDown
                          className={`w-4 h-4 text-slate-500 transition-transform ${
                            isOpen ? "rotate-180" : ""
                          }`}
                        />
                      </div>
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 pt-1 space-y-1.5 border-t border-slate-800/70">
                        {step.items.map((item, i) => {
                          const checked = !!stepProg[i];
                          return (
                            <label
                              key={i}
                              className="flex items-start gap-3 py-1.5 cursor-pointer group"
                            >
                              <button
                                type="button"
                                onClick={() => toggleItem(category, step.id, i)}
                                className={`mt-0.5 w-5 h-5 shrink-0 rounded-md border flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400
                                  ${
                                    checked
                                      ? "bg-emerald-400 border-emerald-400"
                                      : "border-slate-700 group-hover:border-slate-500"
                                  }`}
                              >
                                {checked && (
                                  <Check className="w-3.5 h-3.5 text-slate-950" />
                                )}
                              </button>
                              <span
                                className={`text-sm font-body leading-snug ${
                                  checked
                                    ? "text-slate-500 line-through"
                                    : "text-slate-300"
                                }`}
                              >
                                {item}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Notes view                                                          */
/* ------------------------------------------------------------------ */

function NotesView({ notes, upsertNote, deleteNote }) {
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [tag, setTag] = useState("devops");
  const [filterTag, setFilterTag] = useState("all");

  const resetForm = () => {
    setEditingId(null);
    setTitle("");
    setContent("");
    setTag("devops");
    setShowForm(false);
  };

  const startEdit = (note) => {
    setEditingId(note.id);
    setTitle(note.title);
    setContent(note.content);
    setTag(note.tag);
    setShowForm(true);
  };

  const submit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    upsertNote({
      id: editingId || uid(),
      title: title.trim(),
      content: content.trim(),
      tag,
      updatedAt: Date.now(),
    });
    resetForm();
  };

  const filtered =
    filterTag === "all" ? notes : notes.filter((n) => n.tag === filterTag);

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between gap-4 flex-wrap">
        <div>
          <h1 className="font-display text-2xl font-bold tracking-tight text-slate-50 mb-1">
            Notes
          </h1>
          <p className="text-slate-500 font-body text-sm">
            Write down what you learn, tagged by topic.
          </p>
        </div>
        {!showForm && (
          <button
            onClick={() => setShowForm(true)}
            className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-400 text-slate-950 text-sm font-semibold font-body hover:bg-amber-300 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-300"
          >
            <Plus className="w-4 h-4" /> New note
          </button>
        )}
      </div>

      {showForm && (
        <form
          onSubmit={submit}
          className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 space-y-4"
        >
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono text-slate-500">
              {editingId ? "editing note" : "new note"}
            </span>
            <button
              type="button"
              onClick={resetForm}
              className="text-slate-500 hover:text-slate-300 focus:outline-none"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
          <input
            autoFocus
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title"
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-sm font-body text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your notes here…"
            rows={6}
            className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3.5 py-2.5 text-sm font-body text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-400 resize-none"
          />
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div className="flex gap-2 flex-wrap">
              {NOTE_TAGS.map((t) => (
                <button
                  type="button"
                  key={t.id}
                  onClick={() => setTag(t.id)}
                  className={`text-xs font-body px-3 py-1.5 rounded-full border transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400 ${
                    tag === t.id
                      ? TAG_STYLE[t.id]
                      : "bg-slate-950 text-slate-500 border-slate-800 hover:text-slate-300"
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-amber-400 text-slate-950 text-sm font-semibold font-body hover:bg-amber-300 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-300"
            >
              {editingId ? "Save changes" : "Save note"}
            </button>
          </div>
        </form>
      )}

      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setFilterTag("all")}
          className={`text-xs font-body px-3 py-1.5 rounded-full border transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400 ${
            filterTag === "all"
              ? "bg-slate-800 text-slate-100 border-slate-700"
              : "bg-slate-950 text-slate-500 border-slate-800 hover:text-slate-300"
          }`}
        >
          All
        </button>
        {NOTE_TAGS.map((t) => (
          <button
            key={t.id}
            onClick={() => setFilterTag(t.id)}
            className={`text-xs font-body px-3 py-1.5 rounded-full border transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400 ${
              filterTag === t.id
                ? TAG_STYLE[t.id]
                : "bg-slate-950 text-slate-500 border-slate-800 hover:text-slate-300"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="bg-slate-900/60 border border-dashed border-slate-800 rounded-2xl p-10 text-center">
          <NotebookPen className="w-6 h-6 text-slate-600 mx-auto mb-3" />
          <p className="font-display font-semibold text-slate-200 mb-1">
            No notes yet
          </p>
          <p className="text-sm text-slate-500 font-body">
            Save what you learn as you move through a stage.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {filtered.map((note) => (
            <div
              key={note.id}
              className="bg-slate-900/60 border border-slate-800 rounded-2xl p-5 flex flex-col"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <span
                  className={`text-[11px] font-body px-2 py-0.5 rounded-full border ${TAG_STYLE[note.tag]}`}
                >
                  {NOTE_TAGS.find((t) => t.id === note.tag)?.label}
                </span>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    onClick={() => startEdit(note)}
                    className="p-1.5 rounded-md text-slate-500 hover:text-amber-300 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
                    aria-label="Edit note"
                  >
                    <Pencil className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => deleteNote(note.id)}
                    className="p-1.5 rounded-md text-slate-500 hover:text-rose-300 hover:bg-slate-800 focus:outline-none focus:ring-2 focus:ring-amber-400"
                    aria-label="Delete note"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
              <h3 className="font-display font-semibold text-slate-100 mb-1.5">
                {note.title}
              </h3>
              <p className="text-sm text-slate-400 font-body whitespace-pre-wrap line-clamp-6">
                {note.content}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/*  Checklist view                                                      */
/* ------------------------------------------------------------------ */

function ChecklistView({ tasks, addTask, toggleTask, deleteTask }) {
  const [text, setText] = useState("");
  const [filter, setFilter] = useState("all");

  const submit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    addTask(text.trim());
    setText("");
  };

  const filtered = tasks.filter((t) =>
    filter === "all" ? true : filter === "active" ? !t.done : t.done,
  );

  const pending = tasks.filter((t) => !t.done).length;

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-2xl font-bold tracking-tight text-slate-50 mb-1">
          Checklist
        </h1>
        <p className="text-slate-500 font-body text-sm">
          General to-dos — what you've done and what's next.
        </p>
      </div>

      <form onSubmit={submit} className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add a task…"
          className="flex-1 bg-slate-900/60 border border-slate-800 rounded-lg px-3.5 py-2.5 text-sm font-body text-slate-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-amber-400"
        />
        <button
          type="submit"
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-amber-400 text-slate-950 text-sm font-semibold font-body hover:bg-amber-300 transition-colors focus:outline-none focus:ring-2 focus:ring-amber-300"
        >
          <Plus className="w-4 h-4" /> Add
        </button>
      </form>

      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex gap-2">
          {[
            { id: "all", label: "All" },
            { id: "active", label: "Active" },
            { id: "done", label: "Done" },
          ].map((f) => (
            <button
              key={f.id}
              onClick={() => setFilter(f.id)}
              className={`text-xs font-body px-3 py-1.5 rounded-full border transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400 ${
                filter === f.id
                  ? "bg-slate-800 text-slate-100 border-slate-700"
                  : "bg-slate-950 text-slate-500 border-slate-800 hover:text-slate-300"
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <span className="text-xs font-mono text-slate-500">
          {pending} pending
        </span>
      </div>

      {filtered.length === 0 ? (
        <div className="bg-slate-900/60 border border-dashed border-slate-800 rounded-2xl p-10 text-center">
          <ListChecks className="w-6 h-6 text-slate-600 mx-auto mb-3" />
          <p className="font-display font-semibold text-slate-200 mb-1">
            Nothing here
          </p>
          <p className="text-sm text-slate-500 font-body">
            Add a task above to get started.
          </p>
        </div>
      ) : (
        <div className="space-y-2">
          {filtered.map((task) => (
            <div
              key={task.id}
              className="flex items-center gap-3 bg-slate-900/60 border border-slate-800 rounded-xl px-4 py-3 group"
            >
              <button
                onClick={() => toggleTask(task.id)}
                className={`w-5 h-5 shrink-0 rounded-md border flex items-center justify-center transition-colors focus:outline-none focus:ring-2 focus:ring-amber-400 ${
                  task.done
                    ? "bg-emerald-400 border-emerald-400"
                    : "border-slate-700 hover:border-slate-500"
                }`}
              >
                {task.done && <Check className="w-3.5 h-3.5 text-slate-950" />}
              </button>
              <span
                className={`flex-1 text-sm font-body ${
                  task.done ? "text-slate-500 line-through" : "text-slate-200"
                }`}
              >
                {task.text}
              </span>
              <button
                onClick={() => deleteTask(task.id)}
                className="p-1.5 rounded-md text-slate-600 opacity-0 group-hover:opacity-100 hover:text-rose-300 hover:bg-slate-800 transition-opacity focus:outline-none focus:ring-2 focus:ring-amber-400 focus:opacity-100"
                aria-label="Delete task"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
