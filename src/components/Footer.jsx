import React from "react";
import { FiMail } from "react-icons/fi";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { profile } from "../constants";

const Footer = () => (
  <footer className="border-t border-slate-800/60">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-8 sm:flex-row sm:px-8">
      <p className="text-sm text-slate-500">
        © {new Date().getFullYear()} {profile.name}
      </p>
      <div className="flex items-center gap-1">
        <a href={`mailto:${profile.email}`} className="icon-link" aria-label="Email">
          <FiMail className="h-5 w-5" />
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className="icon-link" aria-label="LinkedIn">
          <FaLinkedin className="h-5 w-5" />
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer" className="icon-link" aria-label="GitHub">
          <FaGithub className="h-5 w-5" />
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
