import type { ReactNode } from "react";
import { motion } from "framer-motion";

type Experience = {
  company: string;
  location: string;
  role: string;
  period: string;
  highlights: string[];
};

type Project = {
  title: string;
  link: string;
  description: string;
  points: string[];
};

const profileLinks = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/muhammadali151/" },
  {
    label: "Upwork",
    href: "https://www.upwork.com/freelancers/~010754b5d963f4a42b?viewMode=1",
  },
  { label: "GitHub", href: "https://github.com/alishah151" },
  { label: "Website", href: "https://muhammad-ali-151.web.app/" },
];

const skills = [
  "ReactJS",
  "TypeScript",
  "VueJS",
  "ElectronJS",
  "NodeJs",
  "ExpressJS",
  "Tailwind CSS",
  "JavaScript",
  "jQuery",
  "HTML",
  "CSS",
  "Responsive/Adaptive Design",
  "Code Optimization",
];

const experiences: Experience[] = [
  {
    company: "SmythOS ",
    location: "Remote Work",
    role: "Senior Frontend Developer (React.js)",
    period: "June 2024 - Nov-2025",
    highlights: [
      "Built responsive user interfaces using React based on Figma designs.",
      "Improved frontend stability by identifying and fixing UI-related issues.",
      "Refactored UI components for reuse across EJS and React applications.",
      "Supported feature releases using A/B testing insights from PostHog.",
      "Implement ACL for multi-teams + Add backend APIs for invitation and onboarding flow.",
    ],
  },
  {
    company: "WZZTECH",
    location: "Remote Work",
    role: "Senior Front End Developer (Vue/React JS)",
    period: "Oct 2023 - June 2024",
    highlights: [
      "Implemented frontend updates to their sales data product.",
      "Streamlined release processes and introduced better team collaboration practices.",
    ],
  },
  {
    company: "INK",
    location: "Remote Work",
    role: "Senior Frontend Developer",
    period: "Sep 2019 - Apr 2023",
    highlights: [
      "Continued development of INK with enhanced product features.",
      "Implemented AI generation workflows in the web application.",
      "Built feature sidebars related to AI generation.",
      "Product: https://app.inkforall.com/",
    ],
  },
  {
    company: "EdgyLabs",
    location: "Remote Work",
    role: "Frontend Developer",
    period: "Jan 2018 - Aug 2019",
    highlights: [
      "Enhanced UI elements for INK desktop application.",
      "Integrated APIs and implemented file system/local cache behaviors for periodic document saving.",
      "Owned build/release and application certification process.",
      "Handled complex JavaScript tasks with ElectronJS, Node.js, Canvas, and D3.",
      "Product: https://inkforall.com/ink-ai-writer/",
    ],
  },
  {
    company: "FakeCrow",
    location: "Remote Work",
    role: "Frontend Developer",
    period: "Feb 2015 - Dec 2017",
    highlights: [
      "Translated designs into functional experiences in Xtensio's core app.",
      "Developed pages for the FakeCrow platform and integrated services into third-party websites.",
      "Used Shopify, WordPress, Canvas, and D3 for engaging web experiences.",
    ],
  },
  {
    company: "Epic Technologies",
    location: "Islamabad, Pakistan",
    role: "Developer",
    period: "Sep 2012 - Dec 2014",
    highlights: [
      "Worked on in-house multi-projection systems.",
      "Upgraded OpenCV project from DirectX7 to DirectX10.",
      "Built interactive displays with Flash animations.",
      "Developed GUI tools for OpenCV command communications and delivery-tracking Android app.",
      "Tech stack: OpenCV, DirectX, WPF, QT, Windows 8 app dev, Android dev.",
    ],
  },
];

const projects: Project[] = [
  {
    title: "Xtensio",
    link: "https://xtensio.com/",
    description:
      "Collaboration platform for sales, marketing, and strategy teams to create and share living presentations.",
    points: [
      "Implemented UI designs and optimized dynamic components for performance.",
      "Implemented multi-user edits on single presentations.",
      "Built export-to-PDF, notifications, and edit/preview modes.",
    ],
  },
  {
    title: "FakeCrow",
    link: "https://fakecrow.com/",
    description:
      "Core platform implementation and growth-focused product experimentation.",
    points: [
      "Implemented UI designs for the platform.",
      "Performed A/B testing and integrated Google Analytics.",
    ],
  },
  {
    title: "BullsBridge (FakeCrow)",
    link: "https://www.behance.net/gallery/40701677/UXUI-Design-for-Bullsbridge-Capital",
    description: "Main landing page UI implementation.",
    points: ["Implemented polished landing-page UI designs."],
  },
  {
    title: "Arctic Home (FakeCrow)",
    link: "https://www.behance.net/gallery/41501693/Greenpeace-Arctic-Home-Website-Design-and-Style-Guide",
    description:
      "Website implementation with campaign-focused visual storytelling.",
    points: ["Implemented UI designs for the website."],
  },
  {
    title: "BeatStoc (FakeCrow)",
    link: "https://www.behance.net/gallery/22813021/A-Music-Stock-Market-In-The-Making-Product-Design",
    description:
      "Music stock-market product UI with interaction visualizations.",
    points: [
      "Implemented UI designs for website.",
      "Implemented D3-powered charts to show user interactions.",
    ],
  },
  {
    title: "GreenPeace Forest (FakeCrow)",
    link: "https://www.behance.net/gallery/41183435/Greenpeace-Global-Forests-Campaign",
    description: "Single-page, highly optimized campaign experience.",
    points: [
      "Led UI implementation with Canvas reveal animations.",
      "Built framework-free single-page architecture and optimized large-memory usage.",
    ],
  },
  {
    title: "MatchCraft (FakeCrow)",
    link: "https://www.behance.net/gallery/40866793/UXUI-design-for-Matchcraft-Merchant-Center",
    description: "Reusable class-based component implementation.",
    points: [
      "Implemented UI designs for the website.",
      "Designed reusable class-based components.",
    ],
  },
];

const sectionVariant = {
  hidden: { opacity: 0, y: 80 },
  show: { opacity: 1, y: 0 },
};

const cardHover = {
  y: -6,
  scale: 1.01,
  boxShadow:
    "0 0 0 1px rgba(124, 58, 237, 0.55), 0 15px 35px rgba(76, 29, 149, 0.35)",
};

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <motion.section
      variants={sectionVariant}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.22 }}
      transition={{ duration: 1, ease: "easeOut" }}
      className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 md:py-16"
    >
      <h2 className="mb-8 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
        {title}
      </h2>
      {children}
    </motion.section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 antialiased">
      <main>
        <motion.header
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-4 pb-12 pt-20 sm:px-6 md:pb-20 md:pt-28"
        >
          <span className="w-fit rounded-full border border-violet-400/30 bg-violet-500/10 px-4 py-1 text-xs font-medium uppercase tracking-[0.18em] text-violet-200">
            Portfolio
          </span>
          <div className="space-y-4">
            <h1 className="text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
              Muhammad Ali
            </h1>
            <p className="text-lg text-violet-200 sm:text-xl">
              Senior Frontend Developer
            </p>
            <p className="max-w-2xl text-sm leading-relaxed text-slate-300 sm:text-base">
              I build responsive, scalable, and high-impact web products with
              modern JavaScript frameworks. I focus on clean architecture,
              smooth UX, and production-grade performance.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 text-sm text-slate-300">
            <span className="rounded-lg border border-slate-700 px-3 py-2">
              <a href="mailto:muhammadali151@gmail.com">
                muhammadali151@gmail.com
              </a>
            </span>
            <span className="rounded-lg border border-slate-700 px-3 py-2">
              <a href="tel:+923135187093" target="_blank" rel="noreferrer">
                +92 313 5187093
              </a>
            </span>
            <span className="rounded-lg border border-slate-700 px-3 py-2">
              <a
                href="https://wa.me/923135187093"
                target="_blank"
                rel="noreferrer"
              >
                WhatsApp
              </a>
            </span>
          </div>

          <div className="flex flex-wrap gap-3">
            {profileLinks.map((profile) => (
              <a
                key={profile.label}
                href={profile.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl border border-slate-700 px-4 py-2 text-sm text-slate-200 transition hover:border-violet-400/50 hover:text-violet-200"
              >
                {profile.label}
              </a>
            ))}
          </div>
        </motion.header>

        <Section title="Professional Skills Demonstrated">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            {skills.map((skill) => (
              <motion.div
                key={skill}
                whileHover={cardHover}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 px-4 py-4 text-sm font-medium text-slate-100 backdrop-blur-sm"
              >
                {skill}
              </motion.div>
            ))}
          </div>
        </Section>

        <Section title="Professional Experience">
          <div className="space-y-5">
            {experiences.map((job) => (
              <motion.article
                key={`${job.company}-${job.period}`}
                whileHover={cardHover}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6"
              >
                <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-xl font-semibold text-white">
                      {job.company}
                    </h3>
                    <p className="text-sm text-violet-200">
                      {job.role} • {job.location}
                    </p>
                  </div>
                  <span className="text-sm text-slate-400">{job.period}</span>
                </div>
                <ul className="space-y-2 text-sm leading-relaxed text-slate-300">
                  {job.highlights.map((highlight) => (
                    <li key={highlight} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-violet-300" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </Section>

        <Section title="Selected Projects">
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <motion.article
                key={project.title}
                whileHover={cardHover}
                transition={{ type: "spring", stiffness: 220, damping: 18 }}
                className="rounded-2xl border border-slate-800 bg-slate-900/60 p-5 sm:p-6"
              >
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center text-lg font-semibold text-white transition hover:text-violet-200"
                >
                  {project.title}
                </a>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-300">
                  {project.points.map((point) => (
                    <li key={point} className="flex gap-2">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-violet-300" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            ))}
          </div>
        </Section>

        <Section title="Education">
          <motion.div
            whileHover={cardHover}
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
            className="rounded-2xl border border-slate-800 bg-slate-900/60 p-6"
          >
            <h3 className="text-xl font-semibold text-white">
              National University of Sciences and Technology (NUST)
            </h3>
            <p className="mt-1 text-sm text-violet-200">Islamabad, Pakistan</p>
            <p className="mt-4 text-sm text-slate-300">
              BS in Information &amp; Communication System Engineering
            </p>
            <p className="mt-1 text-sm text-slate-400">
              CGPA: 3.2 • Aug 2008 - Apr 2012
            </p>
          </motion.div>
        </Section>
      </main>
    </div>
  );
}
