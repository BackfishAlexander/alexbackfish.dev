import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "projects — alexander backfish",
  description: "A collection of projects by Alexander Backfish.",
};

export default function ProjectsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
