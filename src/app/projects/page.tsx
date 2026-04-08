"use client";

import { useEffect, useState } from "react";
import { getProjects } from "@/lib/store";
import type { Project } from "@/lib/types";

export default function ProjectsPage() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getProjects().then((p) => {
      setProjects(p);
      setLoading(false);
    });
  }, []);

  if (loading) {
    return (
      <>
        <h1 className="text-[20px]">
          <span className="text-[#666]">&gt;</span> projects
        </h1>
        <p className="mt-8 text-[#666]">loading...</p>
      </>
    );
  }

  return (
    <>
      <h1 className="text-[20px]">
        <span className="text-[#666]">&gt;</span> projects
      </h1>

      <p className="mt-5 max-w-[620px]">Things I&apos;ve built.</p>

      {projects.length > 0 ? (
        <table className="mt-8">
          <thead>
            <tr>
              <th>name</th>
              <th>description</th>
              <th>tech</th>
              <th>links</th>
            </tr>
          </thead>
          <tbody>
            {projects.map((project) => (
              <tr key={project.id}>
                <td className="whitespace-nowrap text-[#87ff87]">
                  {project.title}
                </td>
                <td className="text-[#ff87af]">{project.description}</td>
                <td className="whitespace-nowrap text-[#666]">
                  {project.technologies.join(", ")}
                </td>
                <td className="whitespace-nowrap">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      src
                    </a>
                  )}
                  {project.githubUrl && project.liveUrl && " | "}
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      live
                    </a>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <p className="mt-8 text-[#666]">no projects yet — check back soon.</p>
      )}
    </>
  );
}
