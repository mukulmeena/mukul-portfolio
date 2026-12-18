import React, { useState } from "react";
import emailjs from "@emailjs/browser";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import {
  EMAIL_JS_PUBLIC_KEY,
  EMAIL_JS_SERVICE_ID,
  EMAIL_JS_TEMPLATE_ID,
  profile,
} from "../constants";
import { Reveal, Section } from "./ui";

const emptyForm = { name: "", email: "", message: "" };

const inputClass =
  "w-full rounded-lg border border-slate-700 bg-slate-950/60 px-3 py-2.5 text-white placeholder-slate-500 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500";

const Contact = () => {
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const name = form.name.trim();
    const email = form.email.trim();
    const message = form.message.trim();

    if (!name || !email || !message) {
      toast.error("Please fill in all the fields.", { position: "bottom-right" });
      return;
    }

    setLoading(true);
    emailjs
      .send(
        EMAIL_JS_SERVICE_ID,
        EMAIL_JS_TEMPLATE_ID,
        {
          from_name: name,
          to_name: profile.name,
          reply_to: email,
          to_email: profile.email,
          message,
        },
        EMAIL_JS_PUBLIC_KEY
      )
      .then(
        () => {
          setLoading(false);
          setForm(emptyForm);
          toast.success("Message sent. I'll reply soon.", { position: "bottom-right" });
        },
        (error) => {
          setLoading(false);
          console.error(error);
          toast.error("Something went wrong. Please email me directly.", {
            position: "bottom-right",
          });
        }
      );
  };

  return (
    <Section
      id="contact"
      eyebrow="Contact"
      title="Let's talk"
      intro="For roles, collaborations, or questions about my work, the fastest way to reach me is email or LinkedIn."
    >
      <div className="grid gap-6 lg:grid-cols-5">
        <Reveal className="card p-6 sm:p-8 lg:col-span-2">
          <h3 className="text-lg font-semibold text-white">Reach me directly</h3>
          <ul className="mt-6 space-y-4">
            <li>
              <a
                href={`mailto:${profile.email}`}
                className="flex items-center gap-3 text-slate-300 transition hover:text-white"
              >
                <FiMail className="h-5 w-5 text-emerald-400" /> {profile.email}
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-slate-300 transition hover:text-white"
              >
                <FaLinkedin className="h-5 w-5 text-emerald-400" /> LinkedIn
              </a>
            </li>
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-3 text-slate-300 transition hover:text-white"
              >
                <FaGithub className="h-5 w-5 text-emerald-400" /> GitHub
              </a>
            </li>
          </ul>
          <p className="mt-8 text-sm text-slate-400">Based in {profile.location}.</p>
        </Reveal>

        <Reveal delay={0.08} className="card p-6 sm:p-8 lg:col-span-3">
          <form onSubmit={handleSubmit} className="flex flex-col gap-5">
            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-2 block text-sm font-medium text-slate-300">
                  Your name
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  value={form.name}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>
              <div>
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-slate-300">
                  Your email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={form.email}
                  onChange={handleChange}
                  className={inputClass}
                  required
                />
              </div>
            </div>
            <div>
              <label htmlFor="message" className="mb-2 block text-sm font-medium text-slate-300">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={5}
                value={form.message}
                onChange={handleChange}
                className={inputClass}
                required
              />
            </div>
            <button type="submit" disabled={loading} className="btn-primary self-start disabled:opacity-60">
              {loading ? "Sending..." : "Send message"}
            </button>
          </form>
        </Reveal>
      </div>
      <ToastContainer theme="dark" />
    </Section>
  );
};

export default Contact;
