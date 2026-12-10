"use client";

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import img1 from "./images/blini-preview.webp"; // BLINI Restaurant App
import img2 from "./images/img2.jpg"; // TaskFlow Python Task Manager
import img4 from "./images/img4.jpg"; // TechBit News Portal

const projects = [
  {
    title: "BLINI Restaurant",
    description: "TODO: 2-line description",
    image: img1,
    technologies: ["Next.js", "Framer Motion", "TailwindCSS"],
    liveUrl: "https://blini.netlify.app",
  },
  {
    title: "TaskFlow",
    description: "TODO: 2-line description",
    image: img2,
    technologies: ["Python", "Tkinter"],
    codeUrl: "https://github.com/XtremeThaqi/taskflow/tree/main",
  },
  {
    title: "TechInsights",
    description: "TODO: 2-line description",
    image: img4,
    technologies: ["HTML", "JavaScript", "TailwindCSS"],
    liveUrl: "https://erblinthaqi-tech.netlify.app",
  },
];

// Rendered image width: half of the max-w-7xl grid on large screens, full width below.
const IMAGE_SIZES =
  "(min-width: 1280px) 544px, (min-width: 1024px) calc(50vw - 72px), calc(100vw - 72px)";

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
  const hasOddCount = projects.length % 2 === 1;

  return (
    <section
      id="projects"
      className="relative min-h-screen scroll-mt-20 sm:scroll-mt-24 bg-gradient-to-b from-black via-zinc-950 to-black pt-12 sm:pt-16 pb-32 px-5 sm:px-8 overflow-hidden"
    >
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <motion.h2
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-3xl min-[430px]:text-4xl md:text-5xl font-bold text-start tracking-wide text-stone-200"
          >
            My portfolio
          </motion.h2>
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-5">
          {projects.map((project, index) => {
            const links = projectLinks(project);
            // When the count is odd, the last card spans both columns with image and text side by side.
            const isWide = hasOddCount && index === projects.length - 1;

            return (
              <motion.article
                key={project.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: (index % 2) * 0.1 }}
                className={`bg-[#151515] rounded-xl overflow-hidden ${isWide ? "lg:col-span-2 lg:grid lg:grid-cols-2 lg:items-center" : ""}`}
              >
                <div className={`group rounded-xl p-4 sm:p-8 ${isWide ? "lg:pr-4" : ""}`}>
                  <div className="relative rounded-xl overflow-hidden aspect-[4/3] border border-zinc-800/80">
                    {/* Duplicate of the primary button for pointer users; hidden from keyboard/AT. */}
                    <a
                      href={links[0]?.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      tabIndex={-1}
                      aria-hidden="true"
                      className="cursor-pointer"
                    >
                      <Image
                        src={project.image}
                        alt={`Screenshot of ${project.title}`}
                        fill
                        sizes={IMAGE_SIZES}
                        className="object-cover transition-transform duration-700 group-hover:scale-110 motion-reduce:group-hover:scale-100"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
                    </a>
                  </div>
                </div>

                {/* Text */}
                <div className={`flex flex-col gap-5 px-5 sm:px-10 pb-8 ${isWide ? "lg:pl-6 lg:pr-12 lg:py-8" : ""}`}>
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-semibold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-3 max-w-prose text-base leading-relaxed text-zinc-400">
                      {project.description}
                    </p>
                  </div>

                  {/* Tech badges */}
                  <ul className="flex flex-wrap justify-start gap-2" aria-label={`${project.title} technologies`}>
                    {project.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="px-4 py-2 text-[13px] font-medium bg-[#1c1c1c] border border-[#2c2c2c] text-stone-200 hover:bg-[#1f1f1f] rounded-lg cursor-default transition-colors duration-300"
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
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
