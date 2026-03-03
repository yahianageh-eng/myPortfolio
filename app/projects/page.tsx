import Link from "next/link";
import ProjectCard from "@/components/ProjectCard";
import SectionHeader from "@/components/SectionHeader";
import { projects } from "@/data/projects";

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeader
        eyebrow="Projects"
        title="Android portfolio"
        description="A deeper look into mobile products, architecture choices, and delivery outcomes."
      />
      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id as React.Key} project={project} />
        ))}
      </div>
      <div className="mt-12">
        <Link href="/contact" className="btn btn-primary">
          Start a Project
        </Link>
      </div>
    </main>
  );
}
