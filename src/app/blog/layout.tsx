import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "blog — alexander backfish",
  description: "Writing by Alexander Backfish.",
};

export default function BlogLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
