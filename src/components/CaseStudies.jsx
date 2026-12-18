import React from "react";
import { caseStudies } from "../constants";
import { BulletList, Chip, MetricGrid, Reveal, Section } from "./ui";

const BeforeAfter = ({ rows }) => (
  <div className="overflow-hidden rounded-xl border border-slate-800">
    <table className="w-full text-left text-sm">
      <thead className="bg-slate-950/60 text-xs uppercase tracking-wider text-slate-400">
        <tr>
          <th className="px-3 py-2 font-semibold">Action</th>
          <th className="px-3 py-2 font-semibold">Before</th>
          <th className="px-3 py-2 font-semibold text-emerald-400">After</th>
        </tr>
      </thead>
      <tbody className="divide-y divide-slate-800">
        {rows.map((row) => (
          <tr key={row.action} className="align-top">
            <td className="px-3 py-3 font-medium text-white">{row.action}</td>
            <td className="px-3 py-3 text-slate-400">{row.before}</td>
            <td className="px-3 py-3 text-slate-200">{row.after}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

const CaseStudyCard = ({ study }) => (
  <article className="card flex h-full flex-col p-6 sm:p-8">
    <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">
      {study.label}
    </p>
    <h3 className="mt-3 text-2xl font-bold tracking-tight text-white">{study.title}</h3>
    <p className="mt-1 text-sm text-slate-400">{study.meta}</p>
    <p className="mt-4 leading-relaxed text-slate-300">{study.problem}</p>

    <div className="mt-6">
      {study.beforeAfter ? (
        <BeforeAfter rows={study.beforeAfter} />
      ) : (
        <MetricGrid metrics={study.metrics} />
      )}
    </div>

    <BulletList items={study.highlights} className="mt-6 text-[15px]" />

    <div className="mt-auto flex flex-wrap gap-2 pt-6">
      {study.technologies.map((tech) => (
        <Chip key={tech}>{tech}</Chip>
      ))}
    </div>
  </article>
);

const CaseStudies = () => (
  <Section
    id="work"
    eyebrow="Selected work"
    title="Case studies"
    intro="Production systems I lead or built. The code is private, so each case explains the problem, the decisions, and the results."
  >
    <div className="grid gap-6 lg:grid-cols-2">
      {caseStudies.map((study, index) => (
        <Reveal key={study.title} delay={(index % 2) * 0.08}>
          <CaseStudyCard study={study} />
        </Reveal>
      ))}
    </div>
  </Section>
);

export default CaseStudies;
