"use client";

import { motion } from 'framer-motion';
import { FaReact, FaPhp, FaLaravel, FaPython, FaGitAlt, FaFigma, FaHtml5, FaJs } from 'react-icons/fa';
import { RiNextjsFill, RiTailwindCssFill } from 'react-icons/ri';
import { TbBrandFramerMotion, TbMasksTheater } from 'react-icons/tb';
import { SiMysql, SiSupabase, SiPostgresql } from 'react-icons/si';

// Each technology is listed once, grouped by where it's used.
const stack = [
    {
        group: "Frontend",
        items: [
            { icon: <FaReact className="text-cyan-400" />, name: "React" },
            { icon: <RiNextjsFill className="text-white" />, name: "Next.js" },
            { icon: <RiTailwindCssFill className="text-teal-400" />, name: "Tailwind CSS" },
            { icon: <FaJs className="text-[#F7DF1E]" />, name: "JavaScript" },
            { icon: <FaHtml5 className="text-[#E34F26]" />, name: "HTML5" },
            { icon: <TbBrandFramerMotion className="text-pink-500" />, name: "Framer Motion" },
        ],
    },
    {
        group: "Backend",
        items: [
            { icon: <FaPhp className="text-purple-400" />, name: "PHP" },
            { icon: <FaLaravel className="text-rose-500" />, name: "Laravel" },
            { icon: <SiMysql className="text-blue-400" />, name: "MySQL" },
            { icon: <SiSupabase className="text-[#3ECF8E]" />, name: "Supabase" },
            { icon: <SiPostgresql className="text-[#699ECA]" />, name: "PostgreSQL" },
        ],
    },
    {
        group: "Tools",
        items: [
            { icon: <FaGitAlt className="text-[#F1502F]" />, name: "Git" },
            { icon: <FaFigma className="text-red-400" />, name: "Figma" },
            { icon: <TbMasksTheater className="text-[#2EAD33]" />, name: "Playwright" },
            { icon: <FaPython className="text-[#4B8BBE]" />, name: "Python" },
        ],
    },
];

export default function About() {
    return (
        <section className="bg-gradient-to-b from-black via-zinc-950 to-black px-5 py-16 sm:px-8 lg:py-24" id="about">
            <div className="mx-auto max-w-6xl">
                <motion.h2
                    initial={{ opacity: 0, y: -20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    viewport={{ once: true }}
                    className="text-4xl sm:text-5xl font-bold tracking-tight text-white"
                >
                    About Me
                </motion.h2>

                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    className="mt-8 max-w-3xl space-y-5"
                >
                    <p className="text-lg text-zinc-300 leading-relaxed">
                        I&apos;m a full-stack developer from Kosovo. I build websites and web apps for restaurants and small
                        businesses — the design, the front end, and the backend that runs it, using React, Next.js and Laravel.
                    </p>
                    <p className="text-lg text-zinc-300 leading-relaxed">
                        I like taking a project from a rough idea to something real people use, and I care about the details
                        that make it feel fast and easy.
                    </p>
                </motion.div>

                {/* Stack */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="mt-8 rounded-2xl border border-zinc-800/70 bg-zinc-900/40 p-6 lg:p-8"
                >
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Stack</h3>
                    <div className="mt-6 grid gap-6 md:grid-cols-3 md:gap-8 lg:grid-cols-[3fr_2fr_2fr] xl:grid-cols-3">
                        {stack.map(({ group, items }) => (
                            <div key={group}>
                                <h4 className="text-sm font-medium text-zinc-400 lg:text-base">{group}</h4>
                                <ul className="mt-3 flex flex-wrap gap-2 lg:mt-4 lg:gap-2.5">
                                    {items.map((item) => (
                                        <li
                                            key={item.name}
                                            className="select-none inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 text-sm text-zinc-200 lg:gap-2.5 lg:rounded-xl lg:px-4 lg:py-2 lg:text-base"
                                        >
                                            <span aria-hidden="true" className="text-base lg:text-xl">{item.icon}</span>
                                            {item.name}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    transition={{ delay: 0.2 }}
                    viewport={{ once: true }}
                    className="mt-8"
                >
                    <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href="#contact"
                        className="inline-block px-10 py-4 border border-[#1f1f1f] text-center text-white font-medium rounded-2xl transition-all duration-300 ease-in-out bg-[#141414] hover:border-[#2c2c2c] hover:bg-zinc-800/40"
                    >
                        Contact Me
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
}
