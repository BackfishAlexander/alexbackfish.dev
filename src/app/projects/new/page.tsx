"use client";

import ProjectEditor from "@/components/ProjectEditor";
import { createProject } from "@/lib/store";

export default function NewProjectPage() {
  return (
    <>
      <h1 className="text-[20px]">
        <span className="text-[#666]">&gt;</span> new project
      </h1>
      <ProjectEditor onSave={createProject} />
    </>
  );
}
