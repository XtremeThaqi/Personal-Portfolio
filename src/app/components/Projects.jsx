"use client";

import React, { useEffect } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import { projects } from "./projectsData";

// The screenshot takes 3 of 5 columns (60%) of the max-w-6xl row on desktop, minus the
// frame padding; full width below.
const IMAGE_SIZES =
  "(min-width: 1216px) 648px, (min-width: 1024px) calc(60vw - 80px), calc(100vw - 56px)";

function projectLinks(project) {
  const links = [];
  if (project.liveUrl) {
    const label = project.liveLabel ?? "Live site";
    links.push({
      label,
      ariaLabel: `${project.title} ${label.toLowerCase()} (opens in a new tab)`,
      href: project.liveUrl,
      icon: <FiArrowUpRight aria-hidden="true" />,
    });
  }
  if (project.codeUrl) {
    links.push({
      label: "Code",
      ariaLabel: `${project.title} source code on GitHub (opens in a new tab)`,
      href: project.codeUrl,
      icon: <FiGithub aria-hidden="true" />,
    });
  }
  return links;
}

const buttonBase =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold " +
  "transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 " +
  "focus-visible:outline-red-500";
const buttonPrimary = "bg-red-600 text-white hover:bg-red-700";
const buttonSecondary = "border border-[#2c2c2c] bg-[#1c1c1c] text-stone-200 hover:border-red-500/70 hover:bg-[#1f1f1f]";

export default function Projects() {
  // Sofra's free server sleeps when unused, so wake it before someone opens the demo.
  useEffect(() => {
    fetch("https://sofra-api-qvhi.onrender.com/up", { mode: "no-cors" }).catch(() => {});
  }, []);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden bg-gradient-to-b from-black via-zinc-950 to-black px-5 py-16 sm:px-8 lg:py-24"
    >
      <div className="relative z-10 mx-auto max-w-6xl">
        <motion.h2
          id="projects-heading"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-4xl sm:text-5xl font-bold tracking-tight text-white"
        >
          Selected work
        </motion.h2>

        <ol className="mt-8 divide-y divide-zinc-900">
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
                className="relative grid items-center gap-8 py-12 first:pt-0 last:pb-0 lg:grid-cols-5 lg:gap-12 lg:py-16"
              >
                {/* Wide screens: the number sits in the page margin on the same side as the screenshot,
                    rotated so the digits face it (left side reads bottom to top, right side top to
                    bottom). Placing it in the first grid cell lines its top up with the top of the
                    row, which is the top of the screenshot. */}
                <span
                  aria-hidden="true"
                  className={`pointer-events-none absolute bottom-full col-start-1 row-start-1 hidden select-none text-7xl font-bold leading-none text-white/[0.08] min-[1400px]:block ${
                    imageRight
                      ? "left-full ml-6 origin-bottom-left rotate-90"
                      : "right-full mr-6 origin-bottom-right -rotate-90"
                  }`}
                >
                  {number}
                </span>

                {/* Screenshot (60% of the row on desktop) */}
                <div className={`group lg:col-span-3 lg:self-start ${imageRight ? "lg:order-2" : ""}`}>
                  {/* Duplicate of the primary button for pointer users; hidden from keyboard/AT. */}
                  <a
                    href={links[0]?.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={-1}
                    aria-hidden="true"
                    className="block rounded-3xl border border-zinc-800 bg-[#0a0a0a] p-2 sm:p-3"
                  >
                    <span className="relative block aspect-[4/3] overflow-hidden rounded-2xl bg-[#151515]">
                      <Image
                        src={project.image}
                        alt={`Screenshot of ${project.title}`}
                        fill
                        sizes={IMAGE_SIZES}
                        className="object-cover transition-transform duration-500 ease-out group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                      />
                    </span>
                  </a>
                </div>

                {/* Text */}
                <div className={`lg:col-span-2 ${imageRight ? "lg:order-1" : ""}`}>
                  <div>
                    {/* Narrower screens: a small number label instead of the side number */}
                    <p aria-hidden="true" className="mb-3 text-sm font-medium tracking-widest text-white/40 min-[1400px]:hidden">
                      {number}
                    </p>
                    <h3 className="text-3xl sm:text-4xl font-semibold tracking-tight text-white">
                      {project.title}
                    </h3>
                    <p className="mt-3 max-w-prose text-base leading-relaxed text-zinc-400">
                      {project.description}
                    </p>
                    {project.points && (
                      <ul className="mt-4 max-w-prose list-disc space-y-2 pl-5 text-base leading-relaxed text-zinc-400 marker:text-red-500">
                        {project.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    )}
                  </div>

                  {/* Tech tags */}
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={`${project.title} technologies`}>
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 text-sm text-zinc-200"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>

                  {/* Links */}
                  <div className="mt-8 flex flex-wrap gap-3">
                    {links.map((link, i) => (
                      <motion.a
                        key={link.label}
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        whileTap={{ scale: 0.95 }}
                        aria-label={link.ariaLabel}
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
