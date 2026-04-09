"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAdmin } from "./AdminProvider";

export default function Nav() {
  const pathname = usePathname();
  const { isAdmin, logout } = useAdmin();

  const linkClass = (href: string) => {
    const isActive =
      href === "/" ? pathname === "/" : pathname.startsWith(href);
    return `block px-3.5 py-3.5 text-[14px] transition-colors hover:bg-[#1a1a1a] ${
      isActive ? "text-[#87ff87]" : "text-[#ffd7af]"
    }`;
  };

  return (
    <nav className="mb-6 flex items-center border-b border-[#87ff8755]">
      <Link
        href="/"
        className="mr-4 block px-3.5 py-3.5 text-[15px] font-bold text-[#87ff87] transition-colors hover:bg-[#1a1a1a]"
      >
        ~/alex
      </Link>
      <Link href="/projects" className={linkClass("/projects")}>
        projects
      </Link>
      <Link href="/blog" className={linkClass("/blog")}>
        blog
      </Link>
      <a
        href="mailto:backfish.alexander@gmail.com"
        className="ml-auto block px-3.5 py-3.5 text-[14px] text-[#ffd7af] transition-colors hover:bg-[#1a1a1a]"
      >
        contact
      </a>
      {isAdmin && (
        <button
          onClick={logout}
          className="block px-3.5 py-3.5 text-[12px] text-[#87ff87] border-none transition-colors hover:bg-[#1a1a1a]"
        >
          logout
        </button>
      )}
    </nav>
  );
}
