import { existsSync } from "node:fs";
import { join } from "node:path";

// The page is statically prerendered, so this runs at build time: the
// "Download CV" links only render once public/cv.pdf has been added.
export function cvExists(): boolean {
  return existsSync(join(process.cwd(), "public", "cv.pdf"));
}
