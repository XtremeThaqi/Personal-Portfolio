import habitImage from "./images/habit-preview.webp"; // Habit, three phones with the three looks
import sofraImage from "./images/sofra-preview.webp"; // Sofra pickup ordering app (same laptop mockup as DevTrack)
import devtrackImage from "./images/devtrack-preview.webp"; // DevTrack project tracker (laptop mockup, built by scripts/build-devtrack-mockup.mjs)
import bliniImage from "./images/blini-preview.webp"; // BLINI Restaurant App

// Shared by the Projects section and the hero's screenshot stack.
export const projects = [
    {
        title: "Habit",
        description:
            "A habit tracker for your phone, with three completely different looks. It has streaks, a focus timer, statistics and reminders, all running on my own API. Add it to your Home Screen like an app, or try the demo without an account.",
        image: habitImage,
        technologies: ["React Native", "Expo", "JavaScript", "Laravel", "MySQL", "Docker"],
        liveUrl: "https://habit-erblin.vercel.app",
        liveLabel: "Live demo",
        codeUrl: "https://github.com/XtremeThaqi/Habit-Tracker",
    },
    {
        title: "DevTrack",
        description:
            "A project tracker for developers, with a task board, notes and an activity timeline. Users connect their own GitHub and their repos show up automatically. I security-tested it myself, and you can try the demo without an account.",
        image: devtrackImage,
        technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "Supabase", "PostgreSQL"],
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
