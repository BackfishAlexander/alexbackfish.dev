/**
 * Static data — profile info that doesn't change at runtime.
 * For dynamic content (projects, blog), see store.ts.
 */

import type { Profile } from "./types";

export async function getProfile(): Promise<Profile> {
  return {
    name: "Alexander Backfish",
    role: "Software Engineer",
    email: "backfish.alexander@gmail.com",
    phone: "(812) 564 4319",
    location: "Raleigh, NC",
    bio: "I build things for the web with an emphasis on getting the details right. Always looking for the next interesting problem to solve.",
    aboutParagraphs: [
      "I'm a software engineer based in Raleigh, NC. I focus on building software that is thoughtfully designed, thoroughly tested, and built to last. I believe the best code is code that's easy to understand and satisfying to maintain.",
      "My work spans across the stack — I'm as comfortable wiring up a REST API as I am fine-tuning a component's layout and interaction design. I'm drawn to problems that sit at the intersection of engineering and user experience.",
      "Outside of work, I spend my time exploring new technologies, contributing to open source, and constantly learning. If something's broken, I want to understand why — and then fix it properly.",
    ],
    linkedinUrl: "https://www.linkedin.com/in/alexander-backfish/",
    githubUrl: "https://github.com/BackfishAlexander",
  };
}
