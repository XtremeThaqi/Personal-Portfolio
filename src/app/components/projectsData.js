import bliniImage from "./images/blini-preview.webp"; // BLINI Restaurant App
import taskflowImage from "./images/img2.jpg"; // TaskFlow Python Task Manager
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
        title: "TaskFlow",
        description:
            "A lightweight Windows to-do app built with Python and Tkinter. Add tasks with Enter, mark them done so they drop to the bottom, and delete them. It ships as a single .exe you just double-click.",
        role: "Solo project — design and development",
        image: taskflowImage,
        technologies: ["Python", "Tkinter"],
        codeUrl: "https://github.com/XtremeThaqi/taskflow",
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
