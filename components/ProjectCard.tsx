import Link from "next/link";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article
      className={`card flex h-full flex-col gap-6 ${
        project.type === "featured" ? "border-glow/40" : "border-white/10"
      }`}
    >
      <div>
        <h3 className="text-xl font-semibold text-sand">{project.title}</h3>
        <p className="mt-3 text-sm text-sand/70">{project.description}</p>
      </div>
      <div className="flex flex-wrap gap-2">
        {project.stack.map((item) => (
          <span
            key={item}
            className="rounded-full border border-white/10 px-3 py-1 text-xs text-sand/70"
          >
            {item}
          </span>
        ))}
      </div>
      <Link href={project.link} className="btn btn-ghost w-fit">
        {project.linkLabel}
      </Link>
    </article>
  );
}
