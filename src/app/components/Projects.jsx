"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { projects } from "./projectsData";

// The screenshot takes 60% of the row on desktop (minus the column gap); full width below.
const IMAGE_SIZES =
  "(min-width: 1280px) 700px, (min-width: 1024px) calc(60vw - 60px), calc(100vw - 40px)";

function projectLinks(project) {
  const links = [];
  if (project.liveUrl) {
    links.push({ label: "Live site", href: project.liveUrl, icon: <FiArrowUpRight aria-hidden="true" /> });
  }
  if (project.codeUrl) {
    links.push({ label: "Code", href: project.codeUrl, icon: <FiGithub aria-hidden="true" /> });
  }
  return links;
}

const buttonBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold " +
  "transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "focus-visible:outline-red-500";
const buttonPrimary = "bg-red-600 text-white hover:bg-red-500";
const buttonSecondary = "border border-[#2c2c2c] bg-[#1c1c1c] text-stone-200 hover:border-red-500/70 hover:bg-[#1f1f1f]";

export default function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative scroll-mt-20 sm:scroll-mt-24 bg-gradient-to-b from-black via-zinc-950 to-black pt-16 sm:pt-20 pb-4 px-5 sm:px-8 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        <motion.h2
          id="projects-heading"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-3xl min-[430px]:text-4xl md:text-5xl font-bold text-start tracking-wide text-stone-200"
        >
          Selected work
        </motion.h2>

        <ol className="mt-6 divide-y divide-zinc-900">
          {projects.map((project, index) => {
            const links = projectLinks(project);
            const imageRight = index % 2 === 1;
            const number = String(index + 1).padStart(2, "0");

            return (
              <motion.li
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5 }}
                className={`grid items-center gap-8 py-12 sm:py-16 last:pb-0 lg:gap-12 ${imageRight ? "lg:grid-cols-[2fr_3fr]" : "lg:grid-cols-[3fr_2fr]"}`}
              >
                {/* Screenshot (60% of the row on desktop) */}
                <div className={`group ${imageRight ? "lg:order-2" : ""}`}>
                  {/* Duplicate of the primary button for pointer users; hidden from keyboard/AT. */}
                  <a
                    href={links[0]?.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={-1}
                    aria-hidden="true"
                    className="relative block aspect-[4/3] overflow-hidden rounded-2xl border border-zinc-800/80 bg-[#151515]"
                  >
                    <Image
                      src={project.image}
                      alt={`Screenshot of ${project.title}`}
                      fill
                      sizes={IMAGE_SIZES}
                      className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                    />
                  </a>
                </div>

                {/* Text */}
                <div className={`flex flex-col gap-5 ${imageRight ? "lg:order-1" : ""}`}>
                  <div>
                    <p aria-hidden="true" className="text-5xl sm:text-6xl font-bold leading-none tracking-tight text-zinc-700">
                      {number}
                    </p>
                    <h3 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                      {project.title}
                    </h3>
                    <p className="mt-3 max-w-prose text-base leading-relaxed text-zinc-400">
                      {project.description}
                    </p>
                    <p className="mt-4 text-sm text-zinc-300">
                      <span className="mr-2 text-xs font-semibold uppercase tracking-widest text-zinc-500">My role</span>
                      {project.role}
                    </p>
                  </div>

                  {/* Tech tags */}
                  <ul className="flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="px-3.5 py-1.5 text-[13px] font-medium bg-[#1c1c1c] border border-[#2c2c2c] text-stone-200 rounded-lg"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {/* Links */}
                  <div className="flex flex-wrap gap-3">
                    {links.map((link, i) => (
                      <motion.a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileTap={{ scale: 0.95 }}
                        aria-label={`${project.title}: ${link.label} (opens in a new tab)`}
                        className={`${buttonBase} ${i === 0 ? buttonPrimary : buttonSecondary}`}
                      >
                        {link.label}
                        {link.icon}
                      </motion.a>
                    ))}
                  </div>
                </div>
              </motion.li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
