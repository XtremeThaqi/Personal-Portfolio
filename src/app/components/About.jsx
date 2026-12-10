"use client";

import { motion } from 'framer-motion';
import { FaReact, FaPhp, FaLaravel, FaPython, FaGitAlt, FaFigma, FaHtml5, FaJs } from 'react-icons/fa';
import { RiNextjsFill, RiTailwindCssFill } from 'react-icons/ri';
import { TbBrandFramerMotion } from 'react-icons/tb';
import { SiMysql } from 'react-icons/si';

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
            { icon: <FaPython className="text-[#4B8BBE]" />, name: "Python" },
        ],
    },
    {
        group: "Tools",
        items: [
            { icon: <FaGitAlt className="text-[#F1502F]" />, name: "Git" },
            { icon: <FaFigma className="text-red-400" />, name: "Figma" },
        ],
    },
];

export default function About() {
    return (
        <section className="scroll-mt-16 bg-gradient-to-b from-black via-zinc-950 to-black pt-28 pb-16 sm:pt-32 sm:pb-20 px-5 sm:px-8" id="about">
            <div className="max-w-6xl mx-auto">
                <div className="max-w-3xl space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        viewport={{ once: true }}
                        className="space-y-2"
                    >
                        <h2 className="text-5xl font-bold text-gray-200">
                            About Me
                        </h2>
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-1 bg-red-500 rounded-full"></div>
                            <p className="text-xl text-zinc-300">
                                Full-Stack Developer
                            </p>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                        className="space-y-6"
                    >
                        <p className="text-lg text-zinc-300 leading-relaxed">
                            Hi there! I&apos;m <span className="font-bold">Erblin Thaqi</span>, a passionate full-stack developer from Kosovo.
                            I specialize in building modern web applications with React, Next.js, and PHP/Laravel.
                        </p>
                        <p className="text-lg text-zinc-300 leading-relaxed">
                            What I enjoy most about development is seeing an idea turn into something real. I like experimenting with different approaches, solving problems, and improving my work as I learn.
                        </p>
                    </motion.div>
                </div>

                {/* Stack */}
                <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="mt-12 rounded-2xl border border-zinc-800/70 bg-zinc-900/40 p-5 sm:p-6"
                >
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Stack</h3>
                    <div className="mt-4 grid gap-6 md:grid-cols-[3fr_2fr_1.2fr] md:gap-8">
                        {stack.map(({ group, items }) => (
                            <div key={group}>
                                <h4 className="text-sm font-medium text-zinc-400">{group}</h4>
                                <ul className="mt-3 flex flex-wrap gap-2">
                                    {items.map((item) => (
                                        <li
                                            key={item.name}
                                            className="select-none inline-flex items-center gap-2 rounded-lg border border-zinc-800 bg-zinc-900/80 px-3 py-1.5 text-sm text-zinc-200"
                                        >
                                            <span aria-hidden="true" className="text-base">{item.icon}</span>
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
                    className="pt-12"
                >
                    <motion.a
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        href="#contact"
                        className="inline-block px-10 py-5 border border-[#1f1f1f] text-center text-white font-medium rounded-2xl text-lg transition-all duration-300 ease-in-out bg-[#141414] hover:border-[#2c2c2c] hover:bg-zinc-800/40"
                    >
                        Contact Me
                    </motion.a>
                </motion.div>
            </div>
        </section>
    );
}
