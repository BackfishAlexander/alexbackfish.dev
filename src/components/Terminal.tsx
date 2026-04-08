import type { Profile } from "@/lib/types";

interface TerminalProps {
  profile: Profile;
}

export default function Terminal({ profile }: TerminalProps) {
  return (
    <pre className="terminal-box mt-8">
      <code>
        <span className="text-[#666]">$ </span>
        <span className="text-[#87ff87]">cat</span>
        {" profile.json\n"}
        <span className="text-[#666]">{"{\n"}</span>
        {"  "}
        <span className="text-[#87ff87]">{'"name"'}</span>
        {": "}
        <span className="text-[#ff87af]">{`"${profile.name}"`}</span>
        {",\n"}
        {"  "}
        <span className="text-[#87ff87]">{'"role"'}</span>
        {": "}
        <span className="text-[#ff87af]">{`"${profile.role}"`}</span>
        {",\n"}
        {"  "}
        <span className="text-[#87ff87]">{'"location"'}</span>
        {": "}
        <span className="text-[#ff87af]">{`"${profile.location}"`}</span>
        {",\n"}
        {"  "}
        <span className="text-[#87ff87]">{'"email"'}</span>
        {": "}
        <span className="text-[#5fffff]">{`"${profile.email}"`}</span>
        {",\n"}
        {"  "}
        <span className="text-[#87ff87]">{'"github"'}</span>
        {": "}
        <span className="text-[#5fffff]">{`"${profile.githubUrl}"`}</span>
        {",\n"}
        {"  "}
        <span className="text-[#87ff87]">{'"linkedin"'}</span>
        {": "}
        <span className="text-[#5fffff]">{`"${profile.linkedinUrl}"`}</span>
        {"\n"}
        <span className="text-[#666]">{"}\n"}</span>
        <span className="text-[#666]">$ </span>
        <span className="inline-block h-[12px] w-[6px] animate-[cursor-blink_1.5s_step-start_infinite] bg-[#ffd7af]" />
      </code>
    </pre>
  );
}
