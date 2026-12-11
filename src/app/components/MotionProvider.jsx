"use client";

import { MotionConfig } from "framer-motion";

// "user" makes every framer-motion animation honour prefers-reduced-motion:
// transform/layout animations are skipped, only opacity changes remain.
export default function MotionProvider({ children }) {
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
