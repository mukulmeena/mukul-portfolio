import React from "react";
import { about } from "../constants";
import { Reveal, Section } from "./ui";

const About = () => (
  <Section
    id="about"
    eyebrow="About"
    title="A hands-on lead across product, code, and clients"
    intro={about.summary}
  >
    <div className="grid gap-6 md:grid-cols-3">
      {about.pillars.map((pillar, index) => (
        <Reveal key={pillar.title} delay={index * 0.08} className="card p-6">
          <h3 className="text-lg font-semibold text-white">{pillar.title}</h3>
          <p className="mt-3 leading-relaxed text-slate-400">{pillar.text}</p>
        </Reveal>
      ))}
    </div>
  </Section>
);

export default About;
