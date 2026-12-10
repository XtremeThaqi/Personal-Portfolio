import React from "react";
import Image from "next/image";
import { FiDownload } from "react-icons/fi";
import { socialLinks, socialAriaLabel, CV_URL } from "./socialLinks";
import { projects } from "./projectsData";

// Hero renders on the server and uses a short CSS entrance animation (no JS needed),
// so the text is painted immediately and fully visible within ~300ms.
const delay = (ms) => ({ animationDelay: `${ms}ms` });

// Back-to-front placement of the decorative screenshot stack (desktop only).
const stackLayout = [
    "right-0 top-0 rotate-[7deg] opacity-50",
    "right-[9%] top-[14%] -rotate-[4deg] opacity-75",
    "right-[18%] top-[30%] rotate-[1.5deg]",
];

export default function Home({ showCv = false }) {
    const stack = projects.slice(0, stackLayout.length).reverse();

    return (
        <section id="home" className="relative min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black flex items-center px-5 sm:px-8 overflow-hidden">
            <div className="z-10 mx-auto grid w-full max-w-6xl items-center gap-16 pt-28 pb-16 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)]">
                <div>
                    {/* Status */}
                    <p
                        style={delay(0)}
                        className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-3.5 py-1.5 text-sm font-medium text-zinc-300"
                    >
                        <span className="relative flex size-2" aria-hidden="true">
                            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
                            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                        </span>
                        Available for freelance work
                    </p>

                    <h1 style={delay(40)} className="animate-fade-up">
                        <span className="block text-4xl sm:text-5xl lg:text-[56px] font-black tracking-tighter leading-none text-white">
                            Erblin Thaqi
                        </span>
                        {/* TODO(Erblin): edit this headline — keep it a specific statement of what you do. */}
                        <span className="mt-5 block max-w-2xl text-[28px] sm:text-4xl lg:text-[44px] font-semibold leading-[1.15] tracking-tight text-zinc-200">
                            I build web apps for{" "}
                            <span className="text-red-500">restaurants and small businesses</span>
                            {" "}— from design to database.
                        </span>
                    </h1>

                    {/* Buttons */}
                    <div
                        style={delay(100)}
                        className={`animate-fade-up mt-10 flex flex-col sm:flex-row gap-4 ${showCv ? "mb-4" : "mb-10"}`}
                    >
                        <a
                            href="#contact"
                            className="px-10 py-4 bg-white text-black font-semibold rounded-2xl flex items-center justify-center gap-2 border"
                        >
                            Let&apos;s Talk →
                        </a>

                        <a
                            href="#projects"
                            className="px-10 py-4 border border-[#1f1f1f] text-white font-medium rounded-2xl transition-all duration-300 ease-in-out bg-[#141414] hover:border-[#2c2c2c] hover:bg-zinc-800/40 text-center"
                        >
                            View My Work
                        </a>
                    </div>

                    {showCv && (
                        <div style={delay(140)} className="animate-fade-up mb-10">
                            <a
                                href={CV_URL}
                                download
                                className="-ml-3 inline-flex min-h-11 items-center gap-2 px-3 text-sm font-medium text-zinc-300 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 rounded-lg"
                            >
                                <FiDownload aria-hidden="true" className="text-red-500" />
                                Download CV
                            </a>
                        </div>
                    )}

                    {/* Socials */}
                    <div style={delay(180)} className="animate-fade-up flex gap-4">
                        {socialLinks.map((social) => (
                            <a
                                key={social.label}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={socialAriaLabel(social.label)}
                                className="w-12 h-12 bg-[#141414] border border-[#1f1f1f] rounded-2xl flex items-center justify-center text-xl text-gray-400 transition-colors duration-200 hover:text-white hover:border-[#2c2c2c]"
                            >
                                {social.icon}
                            </a>
                        ))}
                    </div>
                </div>

                {/* Decorative stack of project screenshots (desktop only) */}
                <div
                    aria-hidden="true"
                    style={delay(160)}
                    className="animate-fade-up relative hidden lg:block aspect-[5/4] w-full"
                >
                    <div className="absolute inset-[15%] rounded-full bg-red-600/15 blur-3xl" />
                    {stack.map((project, i) => (
                        <div
                            key={project.title}
                            className={`absolute aspect-[4/3] w-[78%] overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl shadow-black/60 ${stackLayout[i]}`}
                        >
                            <Image
                                src={project.image}
                                alt=""
                                fill
                                sizes="(min-width: 1280px) 400px, 32vw"
                                className="object-cover"
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
