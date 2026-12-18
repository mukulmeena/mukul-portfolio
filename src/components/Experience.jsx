import React from "react";
import { experience } from "../constants";
import { BulletList, Reveal, Section } from "./ui";

const Experience = () => (
  <Section
    id="experience"
    eyebrow="Experience"
    title="Where I've worked"
    intro="Promoted to Technical Lead in July 2026 after building most of CatVera as a software engineer."
  >
    <div className="space-y-6">
      {experience.map((job) => (
        <Reveal key={`${job.company}-${job.roles[0].period}`}>
          <article className="card p-6 sm:p-8">
            <header className="flex items-center gap-4">
              <a href={job.url} target="_blank" rel="noreferrer" className="flex-none">
                <img
                  src={job.logo}
                  alt={job.company}
                  className="h-12 w-12 rounded-xl bg-white object-contain p-1.5"
                />
              </a>
              <div>
                <h3 className="text-xl font-semibold text-white">{job.company}</h3>
                <p className="text-sm text-slate-400">{job.location}</p>
              </div>
            </header>

            <ol className="mt-6 space-y-8 border-l border-slate-800 pl-6">
              {job.roles.map((role) => (
                <li key={role.title} className="relative">
                  <span className="absolute -left-[31px] top-1.5 h-3 w-3 rounded-full border-2 border-emerald-400 bg-slate-950" />
                  <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                    <h4 className="text-lg font-semibold text-white">{role.title}</h4>
                    <p className="text-sm text-slate-400">{role.period}</p>
                  </div>
                  <BulletList items={role.points} className="mt-3" />
                </li>
              ))}
            </ol>
          </article>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default Experience;
