import { FaGithub, FaLinkedinIn, FaInstagram } from "react-icons/fa";
import { RiTwitterXFill } from "react-icons/ri";

export const CV_URL = "/cv.pdf";
export const CV_FILENAME = "Erblin_Thaqi_CV.pdf";

export const socialLinks = [
    { label: "GitHub", icon: <FaGithub aria-hidden="true" />, href: "https://github.com/XtremeThaqi" },
    { label: "X (Twitter)", icon: <RiTwitterXFill aria-hidden="true" />, href: "https://x.com/erblinthaq44084" },
    { label: "LinkedIn", icon: <FaLinkedinIn aria-hidden="true" />, href: "https://linkedin.com/in/erblinthaqi" },
    { label: "Instagram", icon: <FaInstagram aria-hidden="true" />, href: "https://instagram.com/thaqiierblin/" },
];

export const socialAriaLabel = (label) => `Erblin Thaqi on ${label} (opens in a new tab)`;
