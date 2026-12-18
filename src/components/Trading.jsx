import React from "react";
import { FiArrowRight, FiExternalLink } from "react-icons/fi";
import { trading } from "../constants";
import { BulletList, Chip, MetricGrid, Reveal, Section } from "./ui";

const Flow = ({ steps }) => (
  <ol className="flex flex-wrap items-center gap-x-1.5 gap-y-2">
    {steps.map((step, index) => (
      <li key={step} className="flex items-center gap-1.5">
        <span className="rounded-md border border-amber-400/30 bg-amber-400/10 px-2.5 py-1 text-xs font-medium text-amber-200">
          {step}
        </span>
        {index < steps.length - 1 && (
          <FiArrowRight className="h-3.5 w-3.5 flex-none text-slate-500" aria-hidden="true" />
        )}
      </li>
    ))}
  </ol>
);

const TradingCard = ({ project }) => (
  <article className="card flex h-full flex-col p-6 sm:p-8">
    <p className="text-xs font-semibold uppercase tracking-widest text-amber-300">
      {project.label}
    </p>
    <h3 className="mt-3 text-2xl font-bold tracking-tight text-white">{project.title}</h3>
    <p className="mt-1 text-sm text-slate-400">{project.meta}</p>
    <p className="mt-4 leading-relaxed text-slate-300">{project.problem}</p>

    <div className="mt-6">
      <Flow steps={project.flow} />
    </div>
    <div className="mt-6">
      <MetricGrid metrics={project.metrics} />
    </div>

    <BulletList items={project.highlights} className="mt-6 text-[15px]" dotClass="bg-amber-300" />

    {project.credit && (
      <p className="mt-6 border-l-2 border-slate-700 pl-3 text-sm text-slate-400">
        {project.credit}
      </p>
    )}

    <div className="mt-auto flex flex-wrap items-center justify-between gap-4 pt-6">
      <div className="flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <Chip key={tech}>{tech}</Chip>
        ))}
      </div>
      {project.link && (
        <a
          href={project.link.href}
          target="_blank"
          rel="noreferrer"
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-300 hover:text-amber-200"
        >
          {project.link.label} <FiExternalLink />
        </a>
      )}
    </div>
  </article>
);

const Trading = () => (
  <Section
    id="trading"
    eyebrow="Side hustle"
    eyebrowClass="text-amber-300"
    title="Trading systems I build for myself"
    intro={trading.intro}
  >
    <div className="grid gap-4 md:grid-cols-3">
      {trading.principles.map((principle, index) => (
        <Reveal
          key={principle.title}
          delay={index * 0.06}
          className="rounded-xl border border-amber-400/20 bg-amber-400/[0.04] p-5"
        >
          <h3 className="font-semibold text-white">{principle.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">{principle.text}</p>
        </Reveal>
      ))}
    </div>

    <div className="mt-6 grid gap-6 lg:grid-cols-2">
      {trading.projects.map((project, index) => (
        <Reveal key={project.title} delay={index * 0.08}>
          <TradingCard project={project} />
        </Reveal>
      ))}
    </div>

    <p className="mt-6 text-sm text-slate-500">{trading.disclaimer}</p>
  </Section>
);

export default Trading;
