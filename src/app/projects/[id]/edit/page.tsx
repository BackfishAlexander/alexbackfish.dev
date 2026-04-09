"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import ProjectEditor from "@/components/ProjectEditor";
import { getProjectById, updateProject, deleteProject } from "@/lib/store";
import type { Project } from "@/lib/types";

export default function EditProjectPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const [project, setProject] = useState<Project | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProjectById(id).then((p) => {
      if (!p) {
        router.replace("/projects");
        return;
      }
      setProject(p);
      setLoading(false);
    });
  }, [id, router]);

  if (loading || !project) {
    return (
      <>
        <h1 className="text-[20px]">
          <span className="text-[#666]">&gt;</span> edit project
        </h1>
        <p className="mt-8 text-[#666]">loading...</p>
      </>
    );
  }

  return (
    <>
      <h1 className="text-[20px]">
        <span className="text-[#666]">&gt;</span> edit project
      </h1>
      <ProjectEditor
        project={project}
        onSave={(data) => updateProject(project.id, data)}
        onDelete={() => deleteProject(project.id)}
      />
    </>
  );
}
