import React from 'react';
import { ArrowUpRight, Cpu, Github, Linkedin, ShieldCheck, Workflow } from 'lucide-react';

const projects = [
  {
    name: 'AI-List-Assist',
    maturity: 'Active development',
    description:
      'An applied AI project exploring image-to-listing workflows. The checked-in implementation uses Flask, Jinja, and SQLite. A FastAPI, Pydantic, SQLModel, PostgreSQL, and React architecture is planned, not complete.',
    href: 'https://github.com/JenR8ed/AI-List-Assist',
  },
  {
    name: 'hermes-agentic-model-picker-demo',
    maturity: 'Research prototype',
    description:
      'A prototype exploring agentic model selection and routing through a demonstration interface. It is research work, not a production model-routing service.',
    href: 'https://github.com/JenR8ed/hermes-agentic-model-picker-demo',
  },
  {
    name: 'jaios-notion-gateway',
    maturity: 'Implemented component',
    description:
      'A Notion integration component with request validation and event classification. The current router returns a routing label; it does not claim to execute downstream actions or to be a production deployment.',
    href: 'https://github.com/JenR8ed/jaios-notion-gateway',
  },
  {
    name: 'jaios-agentic-core',
    maturity: 'Architecture scaffold',
    description:
      'An early architecture scaffold for agentic-system concepts and interfaces, not a complete runtime.',
    href: 'https://github.com/JenR8ed/jaios-agentic-core',
  },
];

const focusAreas = [
  {
    title: 'AI engineering',
    description: 'Applied AI, LLM integration, and agentic-system prototypes.',
    icon: Cpu,
  },
  {
    title: 'Quality engineering',
    description: 'Test automation, validation, and reliable software delivery.',
    icon: ShieldCheck,
  },
  {
    title: 'DevOps and CI/CD',
    description: 'Practical delivery workflows and deployment governance.',
    icon: Workflow,
  },
];

function ProjectCard({ project }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-white/10 bg-zinc-900/70 p-6 shadow-lg">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h3 className="text-lg font-bold text-white">{project.name}</h3>
        <span className="rounded-full border border-rose-400/30 bg-rose-400/10 px-3 py-1 text-xs font-medium text-rose-200">
          {project.maturity}
        </span>
      </div>
      <p className="flex-1 text-sm leading-6 text-zinc-300">{project.description}</p>
      <a
        className="mt-6 inline-flex w-fit items-center gap-2 text-sm font-semibold text-rose-300 hover:text-rose-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-300"
        href={project.href}
        target="_blank"
        rel="noreferrer"
        aria-label={`View source for ${project.name}`}
      >
        View source <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
      </a>
    </article>
  );
}

function App() {
  return (
    <div className="min-h-screen bg-zinc-950 px-4 py-8 text-zinc-100 sm:px-8">
      <div className="mx-auto max-w-5xl space-y-12">
        <header className="rounded-3xl border border-white/10 bg-gradient-to-br from-zinc-900 to-zinc-950 p-7 shadow-2xl sm:p-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="max-w-3xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-rose-300">
                Engineering portfolio
              </p>
              <h1 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
                Jennifer McKinley
              </h1>
              <p className="mt-4 text-xl font-semibold text-rose-200">
                AI Engineer &amp; SDET Architect
              </p>
              <p className="mt-5 max-w-2xl leading-7 text-zinc-300">
                Focused on AI engineering, agentic systems, quality engineering,
                test automation, and DevOps. This portfolio links to public
                project work and distinguishes implemented components from
                research prototypes and planned architecture.
              </p>
            </div>
            <nav aria-label="Profile links" className="flex flex-wrap gap-4 text-sm">
              <a
                className="inline-flex items-center gap-2 text-zinc-300 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-300"
                href="https://github.com/JenR8ed"
                target="_blank"
                rel="noreferrer"
              >
                <Github aria-hidden="true" className="h-4 w-4" /> GitHub
              </a>
              <a
                className="inline-flex items-center gap-2 text-zinc-300 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-300"
                href="https://linkedin.com/in/jenr8ed-ai"
                target="_blank"
                rel="noreferrer"
              >
                <Linkedin aria-hidden="true" className="h-4 w-4" /> LinkedIn
              </a>
              <a
                className="inline-flex items-center gap-2 text-zinc-300 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-300"
                href="https://jenr8edai.com/"
                target="_blank"
                rel="noreferrer"
              >
                <ArrowUpRight aria-hidden="true" className="h-4 w-4" /> Portfolio
              </a>
            </nav>
          </div>
        </header>

        <main className="space-y-12">
          <section aria-labelledby="focus-heading">
            <h2 id="focus-heading" className="mb-5 text-2xl font-bold text-white">
              Engineering focus
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              {focusAreas.map(({ title, description, icon: Icon }) => (
                <article
                  key={title}
                  className="rounded-2xl border border-white/10 bg-zinc-900/50 p-5"
                >
                  <Icon aria-hidden="true" className="mb-4 h-6 w-6 text-rose-300" />
                  <h3 className="font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-zinc-400">{description}</p>
                </article>
              ))}
            </div>
          </section>

          <section aria-labelledby="projects-heading">
            <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
              <div>
                <h2 id="projects-heading" className="text-2xl font-bold text-white">
                  Selected public projects
                </h2>
                <p className="mt-2 text-sm text-zinc-400">
                  Project status reflects the linked repository, not a claim of production readiness.
                </p>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              {projects.map((project) => (
                <ProjectCard key={project.name} project={project} />
              ))}
            </div>
          </section>
        </main>

        <footer className="border-t border-white/10 pt-6 text-sm text-zinc-500">
          <p>
            Project descriptions are scoped to the public repositories linked above.
          </p>
        </footer>
      </div>
    </div>
  );
}

export default App;
