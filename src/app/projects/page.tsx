import { getProjects } from "@/lib/data";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "projects — alexander backfish",
  description: "A collection of projects by Alexander Backfish.",
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <>
      <h1 className="text-[20px]">
        <span className="text-[#666]">&gt;</span> projects
      </h1>

      <p className="mt-5 max-w-[620px]">
        Things I&apos;ve built.
      </p>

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
                <td className="text-[#87ff87] whitespace-nowrap">
                  {project.title}
                </td>
                <td className="text-[#ff87af]">{project.description}</td>
                <td className="text-[#666] whitespace-nowrap">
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
