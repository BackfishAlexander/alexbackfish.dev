"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Nav() {
  const pathname = usePathname();

  const linkClass = (href: string) => {
    const isActive =
      href === "/" ? pathname === "/" : pathname.startsWith(href);
    return `block px-[13px] py-[14px] transition-colors hover:bg-[#333] ${
      isActive ? "text-[#87ff87]" : "text-[#ffd7af]"
    }`;
  };

  return (
    <nav className="mb-[21px] flex border-b border-[#87ff8755]">
      <Link href="/" className={linkClass("/")}>
        home
      </Link>
      <Link href="/projects" className={linkClass("/projects")}>
        projects
      </Link>
      <Link href="/blog" className={linkClass("/blog")}>
        blog
      </Link>
      <a
        href="mailto:backfish.alexander@gmail.com"
        className="ml-auto block px-[13px] py-[14px] text-[#ffd7af] transition-colors hover:bg-[#333]"
      >
        contact
      </a>
    </nav>
  );
}
