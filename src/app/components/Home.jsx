import React from "react";
import Image from "next/image";
import { FiDownload } from "react-icons/fi";
import { socialLinks, socialAriaLabel, CV_URL } from "./socialLinks";
import { projects } from "./projectsData";

// Hero renders on the server and uses a short CSS entrance animation (no JS needed),
// so the text is painted immediately and fully visible within ~300ms.
const delay = (ms) => ({ animationDelay: `${ms}ms` });

// Back-to-front placement of the decorative screenshot stack (desktop only).
// The back two are fanned out and zoomed in on the laptop screen (scale-150), then
// brightened, so the parts that peek out show real screen content. The front one
// sits on top with a stronger shadow and a ring.
const stackLayout = [
    { card: "right-0 top-0 rotate-6 shadow-black/60", image: "scale-150 brightness-125" },
    { card: "right-16 top-16 -rotate-3 shadow-black/60", image: "scale-150 brightness-125" },
    { card: "right-32 top-32 rotate-1 z-10 shadow-black/80 ring-1 ring-white/10", image: "" },
];

export default function Home({ showCv = false }) {
    const stack = projects.slice(0, stackLayout.length).reverse();

    return (
        <section id="home" className="relative flex items-center overflow-hidden bg-gradient-to-b from-black via-zinc-950 to-black px-5 pt-32 pb-16 sm:px-8 lg:min-h-screen">
            <div className="z-10 mx-auto grid w-full max-w-6xl items-center gap-x-8 gap-y-16 lg:grid-cols-12">
                <div className="lg:col-span-7">
                    {/* Status */}
                    <p
                        style={delay(0)}
                        className="animate-fade-up mb-6 inline-flex items-center gap-2 rounded-full border border-zinc-800 bg-zinc-900/70 px-3 py-1.5 text-sm font-medium text-zinc-300"
                    >
                        <span className="relative flex size-2" aria-hidden="true">
                            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60 motion-safe:animate-ping" />
                            <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
                        </span>
                        Available for freelance work
                    </p>

                    <h1 style={delay(40)} className="animate-fade-up">
                        <span className="block text-4xl sm:text-5xl lg:text-6xl font-black tracking-tighter leading-none text-white">
                            Erblin Thaqi
                        </span>
                        {/* TODO(Erblin): edit this headline — keep it a specific statement of what you do. */}
                        <span className="mt-4 block max-w-2xl text-3xl sm:text-4xl lg:text-5xl font-semibold leading-tight tracking-tight text-zinc-200">
                            I build web apps for{" "}
                            <span className="text-red-500">restaurants and small businesses</span>
                            {" "}— from design to database.
                        </span>
                    </h1>

                    {/* Buttons */}
                    <div
                        style={delay(100)}
                        className="animate-fade-up mt-8 flex flex-col sm:flex-row gap-4"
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
                        <div style={delay(140)} className="animate-fade-up mt-4">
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
                    <div style={delay(180)} className="animate-fade-up mt-8 flex gap-4">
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
                    className="animate-fade-up relative hidden aspect-square w-full lg:col-span-5 lg:block"
                >
                    <div className="absolute inset-12 rounded-full bg-red-600/15 blur-3xl" />
                    {stack.map((project, i) => (
                        <div
                            key={project.title}
                            className={`absolute aspect-[4/3] w-3/4 overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900 shadow-2xl ${stackLayout[i].card}`}
                        >
                            <Image
                                src={project.image}
                                alt=""
                                fill
                                sizes="(min-width: 1216px) 350px, 28vw"
                                className={`object-cover ${stackLayout[i].image}`}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
