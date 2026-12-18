import React from "react";
import { motion } from "framer-motion";

export const Reveal = ({ children, delay = 0, className = "" }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 16 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: 0.5, delay }}
  >
    {children}
  </motion.div>
);

export const Section = ({
  id,
  eyebrow,
  title,
  intro,
  eyebrowClass = "text-emerald-400",
  children,
}) => (
  <section id={id} className="scroll-mt-16 border-t border-slate-800/60 py-20 sm:py-24">
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <Reveal>
        <p className={`text-sm font-semibold uppercase tracking-widest ${eyebrowClass}`}>
          {eyebrow}
        </p>
        <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {title}
        </h2>
        {intro && (
          <p className="mt-4 max-w-3xl text-lg leading-relaxed text-slate-400">{intro}</p>
        )}
      </Reveal>
      <div className="mt-12">{children}</div>
    </div>
  </section>
);

export const Chip = ({ children }) => (
  <span className="rounded-full border border-slate-700/80 bg-slate-800/60 px-3 py-1 text-xs font-medium text-slate-300">
    {children}
  </span>
);

export const BulletList = ({ items, className = "", dotClass = "bg-emerald-400" }) => (
  <ul className={`space-y-2.5 ${className}`}>
    {items.map((item) => (
      <li key={item} className="flex gap-3 text-slate-300">
        <span className={`mt-2.5 h-1.5 w-1.5 flex-none rounded-full ${dotClass}`} />
        <span className="leading-relaxed">{item}</span>
      </li>
    ))}
  </ul>
);

export const MetricGrid = ({ metrics }) => (
  <dl className="grid grid-cols-3 gap-3">
    {metrics.map((metric) => (
      <div
        key={metric.label}
        className="flex flex-col-reverse rounded-xl border border-slate-800 bg-slate-950/60 p-2.5 sm:p-3"
      >
        <dt className="mt-1 text-xs leading-snug text-slate-400">{metric.label}</dt>
        <dd className="text-base font-bold text-white sm:text-xl">{metric.value}</dd>
      </div>
    ))}
  </dl>
);
