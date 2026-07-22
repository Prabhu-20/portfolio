import Image from "next/image";

const frontend = [
  "Angular",
  "React",
  "Next.js (App Router)",
  "TypeScript",
  "JavaScript (ES6+)",
  "Tailwind CSS",
  "RxJS",
  "NgRx",
  "React Hook Form",
  "Zod",
  "Responsive Web Design",
];

const backend = [
  "NestJS",
  "Node.js",
  "Express.js",
  "REST API Development",
  "Authentication & Authorization",
  "Background Job Processing",
  "Workflow Automation",
];

const databases = ["PostgreSQL", "MongoDB", "Redis"];

const devops = [
  "Docker",
  "Docker Compose",
  "Portainer",
  "Git & GitHub",
  "pnpm",
  "Turborepo",
  "ESLint",
  "Prettier",
];

const focus = [
  "Full Stack Web Development",
  "Enterprise Application Development",
  "Database Design & Optimization",
  "API Architecture",
  "System Integration",
  "Fleet Management Systems",
  "Data Processing & Validation Workflows",
  "Performance Optimization",
];

function SkillGroup({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h3 className="mb-4 font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
        {title}
      </h3>
      <ul className="space-y-2.5">
        {items.map((item) => (
          <li
            key={item}
            className="border-b border-[var(--line)] pb-2.5 text-[0.98rem] leading-relaxed text-[var(--ink-soft)] last:border-b-0 last:pb-0"
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Home() {
  return (
    <div className="min-h-full">
      <header className="absolute inset-x-0 top-0 z-20">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5 md:px-10">
          <a
            href="#top"
            className="font-[family-name:var(--font-display)] text-sm font-semibold tracking-[0.18em] text-white uppercase"
          >
            PL
          </a>
          <nav className="flex items-center gap-6 text-sm font-medium text-white/85">
            <a href="#expertise" className="transition-colors hover:text-white">
              Expertise
            </a>
            <a href="#focus" className="transition-colors hover:text-white">
              Focus
            </a>
            <a href="#about" className="transition-colors hover:text-white">
              About
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        <section className="relative min-h-[100svh] overflow-hidden">
          <Image
            src="/hero.jpg"
            alt="Laptop on a desk with code on screen"
            fill
            priority
            className="hero-media object-cover object-center"
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-[linear-gradient(120deg,rgba(10,22,32,0.88)_0%,rgba(16,36,48,0.72)_48%,rgba(20,48,56,0.55)_100%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(42,138,147,0.22),transparent_42%)]" />

          <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-6 pb-16 pt-28 md:px-10 md:pb-20">
            <div className="max-w-3xl">
              <div className="hero-rule mb-5 h-px w-16 bg-[var(--accent-soft)]" />
              <h1 className="animate-rise font-[family-name:var(--font-display)] text-[clamp(2.8rem,8vw,5.6rem)] leading-[0.95] font-extrabold tracking-[-0.03em] text-white">
                Prabuddha
                <br />
                Lamichhane
              </h1>
              <p className="animate-rise-delay-1 mt-5 font-[family-name:var(--font-display)] text-xl font-semibold tracking-tight text-[color-mix(in_srgb,white_88%,#2a8a93)] md:text-2xl">
                Full Stack Developer
              </p>
              <p className="animate-rise-delay-2 mt-4 max-w-xl text-base leading-relaxed text-white/78 md:text-lg">
                Building scalable, maintainable web applications across Angular,
                Next.js, NestJS, PostgreSQL, and cloud-native systems.
              </p>
              <div className="animate-rise-delay-3 mt-8 flex flex-wrap gap-3">
                <a
                  href="#expertise"
                  className="inline-flex items-center justify-center bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-soft)]"
                >
                  View expertise
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center justify-center border border-white/35 bg-white/5 px-5 py-3 text-sm font-semibold text-white backdrop-blur-[2px] transition-colors hover:border-white/60 hover:bg-white/10"
                >
                  About me
                </a>
              </div>
            </div>
          </div>
        </section>

        <section
          id="expertise"
          className="border-t border-[var(--line)] bg-[linear-gradient(180deg,#eef3f6_0%,#e6ecef_100%)]"
        >
          <div className="mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
            <div className="max-w-2xl">
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--ink)] md:text-4xl">
                Technical Expertise
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[var(--muted)] md:text-lg">
                A practical stack spanning frontend systems, backend services,
                data stores, and delivery tooling.
              </p>
            </div>

            <div className="mt-14 grid gap-12 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10">
              <SkillGroup title="Frontend" items={frontend} />
              <SkillGroup title="Backend" items={backend} />
              <SkillGroup title="Databases" items={databases} />
              <SkillGroup title="DevOps & Tools" items={devops} />
            </div>
          </div>
        </section>

        <section
          id="focus"
          className="relative overflow-hidden border-t border-[var(--line)] bg-[var(--ink)] text-white"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_10%,rgba(42,138,147,0.28),transparent_40%)]" />
          <div className="relative mx-auto max-w-6xl px-6 py-20 md:px-10 md:py-28">
            <div className="max-w-2xl">
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight md:text-4xl">
                Professional Focus
              </h2>
              <p className="mt-4 text-base leading-relaxed text-white/70 md:text-lg">
                Work that connects product needs with durable engineering
                systems.
              </p>
            </div>

            <ul className="mt-12 grid gap-x-10 gap-y-0 sm:grid-cols-2">
              {focus.map((item) => (
                <li
                  key={item}
                  className="border-t border-white/12 py-4 text-base text-white/88 md:text-[1.05rem]"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section
          id="about"
          className="border-t border-[var(--line)] bg-[linear-gradient(160deg,#f3f7f9_0%,#e7eef2_55%,#dce7ec_100%)]"
        >
          <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-[0.9fr_1.1fr] md:gap-16 md:px-10 md:py-28">
            <div>
              <h2 className="font-[family-name:var(--font-display)] text-3xl font-bold tracking-tight text-[var(--ink)] md:text-4xl">
                About Me
              </h2>
              <p className="mt-4 text-sm font-semibold tracking-[0.14em] text-[var(--accent)] uppercase">
                Journey & approach
              </p>
            </div>
            <div className="space-y-5 text-base leading-relaxed text-[var(--ink-soft)] md:text-lg">
              <p>
                My development journey started with frontend engineering,
                specializing in Angular and React ecosystems, and later expanded
                into backend architecture using NestJS, Node.js, PostgreSQL,
                Redis, Docker, and related technologies.
              </p>
              <p>
                I enjoy working across the entire product lifecycle—from
                designing intuitive user interfaces to developing robust APIs and
                database architectures. My work often involves designing scalable
                architectures, improving developer workflows, and building
                reliable systems that support real-world business operations.
              </p>
              <p>
                I believe in writing clean, maintainable code and staying current
                with modern development practices. I am particularly interested
                in scalable web applications, backend architecture, cloud-native
                development, and modern JavaScript/TypeScript ecosystems.
              </p>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-[var(--line)] bg-[#dce6ec]">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-8 text-sm text-[var(--muted)] md:flex-row md:items-center md:justify-between md:px-10">
          <p className="font-[family-name:var(--font-display)] font-semibold tracking-tight text-[var(--ink)]">
            Prabuddha Lamichhane
          </p>
          <p>Full Stack Developer · Angular · Next.js · NestJS · PostgreSQL</p>
        </div>
      </footer>
    </div>
  );
}
