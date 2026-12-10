import React from "react";
import { FiDownload } from "react-icons/fi";
import { socialLinks, socialAriaLabel, CV_URL } from "./socialLinks";

// Kept for existing imports; the data lives in ./socialLinks.
export { socialLinks };

// Hero renders on the server and uses a short CSS entrance animation (no JS needed),
// so the text is painted immediately and fully visible within ~300ms.
const delay = (ms) => ({ animationDelay: `${ms}ms` });

export default function Home({ showCv = false }) {
    return (
        <section id="home" className="relative min-h-screen bg-gradient-to-b from-black via-zinc-950 to-black flex items-center justify-center px-5 sm:px-8 overflow-hidden mx-auto">
            <div className="z-10 max-w-6xl pt-28">
                {/* Main name */}
                <h1
                    style={delay(0)}
                    className="animate-fade-up text-6xl sm:text-7xl lg:text-8xl font-black text-white tracking-tighter text-center leading-none mb-6"
                >
                    Erblin Thaqi
                </h1>

                {/* Tagline */}
                <p
                    style={delay(40)}
                    className="animate-fade-up text-2xl sm:text-3xl text-zinc-400 font-light text-center max-w-3xl mx-auto mb-4 tracking-wider"
                >
                    Full-Stack Developer crafting{" "}
                    <span className="text-red-500 font-medium">digital</span> experiences
                </p>

                {/* Description */}
                <p
                    style={delay(80)}
                    className="animate-fade-up text-lg text-zinc-500 text-center max-w-3xl mx-auto leading-relaxed mb-12 tracking-tight"
                >
                    I build fast, beautiful, and scalable web applications. From idea to production — clean code,
                    pixel-perfect UI, and powerful backends.
                </p>

                {/* Buttons */}
                <div
                    style={delay(120)}
                    className={`animate-fade-up flex flex-col sm:flex-row justify-center gap-5 ${showCv ? "mb-6" : "mb-12"}`}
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
                    <div style={delay(160)} className="animate-fade-up flex justify-center mb-12">
                        <a
                            href={CV_URL}
                            download
                            className="inline-flex min-h-11 items-center gap-2 px-3 text-sm font-medium text-zinc-300 underline-offset-4 transition-colors hover:text-white hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500 rounded-lg"
                        >
                            <FiDownload aria-hidden="true" className="text-red-500" />
                            Download CV
                        </a>
                    </div>
                )}

                <div className="flex flex-col items-center gap-10">
                    {/* Socials */}
                    <div style={delay(200)} className="animate-fade-up flex gap-6">
                        {socialLinks.map((social) => (
                            <a
                                key={social.label}
                                href={social.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={socialAriaLabel(social.label)}
                                className="w-14 h-14 bg-[#141414] border border-[#1f1f1f] rounded-2xl flex items-center justify-center text-2xl text-gray-400 transition-colors duration-200 hover:text-white hover:border-[#2c2c2c]"
                            >
                                {social.icon}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
