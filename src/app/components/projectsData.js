import bliniImage from "./images/blini-preview.webp"; // BLINI Restaurant App
import devtrackImage from "./images/devtrack-preview.webp"; // DevTrack project tracker
import techInsightsImage from "./images/img4.jpg"; // TechInsights News Portal

// Shared by the Projects section and the hero's screenshot stack.
export const projects = [
    {
        title: "BLINI Restaurant",
        description:
            "A concept website for a fictional restaurant, with a scroll-driven cooking-video hero, a responsive menu and a reservation form with full validation. Automated browser, accessibility and reservation tests run on every change.",
        role: "Solo project — design, front end and testing",
        image: bliniImage,
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
        liveUrl: "https://blini.netlify.app",
        codeUrl: "https://github.com/XtremeThaqi/Restaurant-App",
    },
    {
        title: "DevTrack",
        description:
            "A project tracker for developers with a task board, milestones, development notes, docs and Markdown reports. Built on Supabase Auth and Postgres with row-level security, tested with Playwright, and a shared demo that resets itself every hour.",
        role: "Solo project — design, full-stack development and testing",
        image: devtrackImage,
        // A full-width app screenshot: show all of it instead of cropping to the 4:3 frame.
        imageFit: "contain",
        technologies: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Playwright"],
        liveUrl: "https://devtrack-erblin.vercel.app/login",
        liveLabel: "Live demo",
        codeUrl: "https://github.com/XtremeThaqi/DevTrack",
    },
    {
        title: "TechInsights",
        description:
            "A three-page technology news site with category filtering for articles, a newsletter signup and a contact form with client-side validation. Built with plain HTML, JavaScript and Tailwind as a learning project.",
        role: "Solo project — design and front end",
        image: techInsightsImage,
        technologies: ["HTML", "JavaScript", "Tailwind CSS"],
        liveUrl: "https://erblinthaqi-tech.netlify.app",
        codeUrl: "https://github.com/XtremeThaqi/Technology-News",
    },
];
