import { getProfile } from "@/lib/data";
import Terminal from "@/components/Terminal";
import AdminGate from "@/components/AdminGate";

export default async function Home() {
  const profile = await getProfile();

  return (
    <>
      <h1 className="text-[20px]">
        <span className="text-[#666]">&gt;</span> {profile.name.toLowerCase()}
      </h1>

      <p className="mt-5 max-w-[620px]">{profile.bio}</p>

      <p className="mt-4 max-w-[620px]">{profile.aboutParagraphs[0]}</p>

      <div className="mt-7 mb-2 text-center">
        <a
          href={profile.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          github
        </a>
        {" | "}
        <a
          href={profile.linkedinUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          linkedin
        </a>
        {" | "}
        <a href={`mailto:${profile.email}`}>email</a>
        {" | "}
        <span className="text-[#ffd7af]">{profile.phone}</span>
      </div>

      <Terminal profile={profile} />
      <AdminGate />
    </>
  );
}
