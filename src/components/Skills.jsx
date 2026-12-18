import React from "react";
import { skills } from "../constants";
import { Chip, Reveal, Section } from "./ui";

const Skills = () => (
  <Section
    id="skills"
    eyebrow="Skills"
    title="What I work with today"
    intro="Only tools I use hands-on in current production work."
  >
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {skills.map((skill, index) => (
        <Reveal key={skill.group} delay={(index % 3) * 0.06} className="card p-6">
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">
            {skill.group}
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {skill.items.map((item) => (
              <Chip key={item}>{item}</Chip>
            ))}
          </div>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default Skills;
