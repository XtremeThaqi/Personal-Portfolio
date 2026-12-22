import sofraImage from "./images/sofra-preview.webp"; // Sofra pickup ordering app (same laptop mockup as DevTrack)
import devtrackImage from "./images/devtrack-preview.webp"; // DevTrack project tracker (laptop mockup, built by scripts/build-devtrack-mockup.mjs)
import bliniImage from "./images/blini-preview.webp"; // BLINI Restaurant App

// Shared by the Projects section and the hero's screenshot stack.
export const projects = [
    {
        title: "DevTrack",
        description:
            "A project tracker I built for developers, with a task board, milestones, notes, docs and an activity timeline. You can try the demo without an account.",
        points: [
            "Each user connects their own GitHub, read-only. Their repos show up automatically with commits, pull requests and workflow runs.",
            "I scanned my own app and fixed what mattered. For example, oversized profile data could make every page fail, so I blocked it with a database trigger.",
            "Tests check that users can't see each other's data, and GitHub tokens are encrypted with AES-256-GCM.",
            "The home page's main content went from 3.7\u00a0s to 1.0\u00a0s on a simulated slow phone in local tests.",
        ],
        image: devtrackImage,
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL", "Zod", "Vitest", "Playwright"],
        liveUrl: "https://devtrack-erblin.vercel.app/login",
        liveLabel: "Live demo",
        codeUrl: "https://github.com/XtremeThaqi/DevTrack",
    },
    {
        title: "Sofra",
        description:
            "A pickup ordering app for restaurants, built as a school project. Customers, kitchen staff and managers each have their own screens, and order updates appear live without refreshing the page.",
        image: sofraImage,
        technologies: ["React", "TypeScript", "Tailwind CSS", "Laravel", "MySQL", "Laravel Reverb"],
        liveUrl: "https://sofra-erblin.vercel.app",
        liveLabel: "Live demo",
        codeUrl: "https://github.com/XtremeThaqi/praktika-p2-thaqi",
    },
    {
        title: "BLINI Restaurant",
        description:
            "A concept website for a fictional restaurant, with a scroll-driven cooking-video hero, a responsive menu and a reservation form with full validation. Automated browser, accessibility and reservation tests run on every change.",
        image: bliniImage,
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        liveUrl: "https://blini.netlify.app",
        codeUrl: "https://github.com/XtremeThaqi/Restaurant-App",
    },
];
