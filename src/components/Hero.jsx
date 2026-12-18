import React from "react";
import { motion } from "framer-motion";
import { FiArrowRight, FiDownload, FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { now, profile, stats } from "../constants";

const Hero = () => (
  <section id="top" className="relative overflow-hidden pb-20 pt-32 sm:pb-24 sm:pt-40">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60rem_32rem_at_15%_-10%,rgba(16,185,129,0.16),transparent_60%)]"
    />
    <div className="mx-auto max-w-6xl px-5 sm:px-8">
      <div className="grid items-center gap-12 lg:grid-cols-5">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-3"
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-sm font-medium text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            {profile.role} at {profile.company}
          </p>
          <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-white sm:text-7xl">
            {profile.name}
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-slate-300 sm:text-2xl">
            {profile.headline}
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a href="#work" className="btn-primary">
              See case studies <FiArrowRight />
            </a>
            <a href={profile.resume} target="_blank" rel="noreferrer" className="btn-secondary">
              <FiDownload /> Resume
            </a>
            <div className="flex items-center gap-1 sm:ml-2">
              <a href={profile.linkedin} target="_blank" rel="noreferrer" className="icon-link" aria-label="LinkedIn">
                <FaLinkedin className="h-5 w-5" />
              </a>
              <a href={profile.github} target="_blank" rel="noreferrer" className="icon-link" aria-label="GitHub">
                <FaGithub className="h-5 w-5" />
              </a>
              <a href={`mailto:${profile.email}`} className="icon-link" aria-label="Email">
                <FiMail className="h-5 w-5" />
              </a>
            </div>
          </div>
        </motion.div>

        <motion.aside
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="card p-6 lg:col-span-2"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-emerald-400">Now</p>
          <dl className="mt-4 divide-y divide-slate-800">
            {now.map((item) => (
              <div key={item.label} className="py-3 first:pt-0 last:pb-0">
                <dt className="text-xs uppercase tracking-wider text-slate-500">{item.label}</dt>
                <dd className="mt-1 text-slate-200">{item.value}</dd>
              </div>
            ))}
          </dl>
        </motion.aside>
      </div>

      <motion.dl
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-slate-800 bg-slate-800 lg:grid-cols-4"
      >
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col-reverse bg-slate-950 p-6">
            <dt className="mt-1 text-sm text-slate-400">{stat.label}</dt>
            <dd className="text-3xl font-bold tracking-tight text-white">{stat.value}</dd>
          </div>
        ))}
      </motion.dl>
    </div>
  </section>
);

export default Hero;
