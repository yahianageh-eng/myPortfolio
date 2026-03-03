import Link from "next/link";
import SectionHeader from "@/components/SectionHeader";
import ProjectCard from "@/components/ProjectCard";
import TestimonialCard from "@/components/TestimonialCard";
import { projects } from "@/data/projects";

const skills = [
  "Kotlin",
  "Java",
  "Android SDK",
  "MVVM",
  "Clean Architecture",
  "Coroutines/Flow",
  "Firebase",
  "Room",
  "REST APIs",
  "Git"
];

const services = [
  "End-to-end app development",
  "UI implementation",
  "API and Firebase integration",
  "Performance optimization",
  "Bug fixing and refactoring",
  "Maintenance and long-term support"
];

const testimonials = [
  {
    quote:
      "Yahia translated a complex workflow into a smooth Android experience. The app feels fast, reliable, and easy to scale.",
    name: "Client Name",
    role: "Product Owner"
  },
  {
    quote:
      "Clear communication, sharp execution, and a strong understanding of Android architecture. Delivery was ahead of schedule.",
    name: "Client Name",
    role: "Startup Founder"
  }
];

export default function HomePage() {
  return (
    <main className="mx-auto max-w-6xl px-6">
      <section className="py-20 md:py-28" id="hero">
        <div className="grid gap-10 md:grid-cols-[1.3fr_0.7fr] md:items-center">
          <div className="animate-fade-up">
            <p className="section-title">Android App Developer</p>
            <h1 className="mt-4 text-4xl font-semibold text-sand md:text-6xl">
              Yahia Abduh
            </h1>
            <p className="mt-4 text-lg text-sand/80">
              I develop scalable, high-performance Android applications built for long-term growth.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="#projects" className="btn btn-primary">
                View Projects
              </Link>
              <Link href="#contact" className="btn btn-ghost">
                Contact
              </Link>
            </div>
            <div className="mt-10 flex items-center gap-6 text-xs uppercase tracking-[0.35em] text-sand/50">
              <span>Egypt</span>
              <span>Available for collaboration</span>
            </div>
          </div>
          <div className="card animate-fade-in">
            <p className="text-xs uppercase tracking-[0.3em] text-glow/70">Contact</p>
            <div className="mt-6 grid gap-4 text-sm">
              <div className="flex items-center justify-between rounded-xl border border-white/10 px-4 py-3">
                <span>Email</span>
                <span className="text-sand/60">yahianageh40@gmail.com</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 px-4 py-3">
                <span>WhatsApp</span>
                <span className="text-sand/60">+20 155 040 2714</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 px-4 py-3">
                <span>GitHub</span>
                <span className="text-sand/60">github.com/yahianageh-eng</span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/10 px-4 py-3">
                <span>LinkedIn</span>
                <span className="text-sand/60">linkedin.com/</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-16">
        <SectionHeader
          eyebrow="About"
          title="Focused on resilient Android delivery"
          description="I build Android apps that stay fast, stable, and maintainable as they grow. My work blends clean architecture, thoughtful UI implementation, and performance-minded code that scales with your product. I collaborate closely with teams to clarify requirements, plan reliable releases, and move quickly without cutting corners. If it runs on Android, I make sure it feels polished, responsive, and ready for long-term expansion."
        />
      </section>

      <section id="skills" className="py-16">
        <SectionHeader
          eyebrow="Skills"
          title="Modern Android stack for production-ready apps"
          description="Tools and practices I rely on to deliver fast, secure, and maintainable Android products."
        />
        <div className="mt-10 flex flex-wrap gap-3">
          {skills.map((skill) => (
            <span key={skill} className="rounded-full border border-white/10 px-4 py-2 text-sm text-sand/70">
              {skill}
            </span>
          ))}
        </div>
      </section>

      <section id="projects" className="py-16">
        <SectionHeader
          eyebrow="Projects"
          title="Featured mobile work with measurable impact"
          description="Selected projects focused on performance, clarity, and long-term scalability."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.title} project={project} />
          ))}
        </div>
      </section>

      <section id="services" className="py-16">
        <SectionHeader
          eyebrow="Services"
          title="End-to-end Android delivery"
          description="Support from strategy to release with reliable maintenance once the app is live."
        />
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {services.map((service) => (
            <div key={service} className="card flex items-center gap-4">
              <div className="h-2 w-2 rounded-full bg-glow" />
              <p className="text-sm text-sand/80">{service}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="case-study" className="py-16">
        <SectionHeader
          eyebrow="Case Study"
          title="Smart Delivery – Android Delivery Application"
          description="A production-grade delivery workflow optimized for real-time operations."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          <div className="card">
            <p className="text-xs uppercase tracking-[0.3em] text-glow/70">Problem</p>
            <p className="mt-4 text-sm text-sand/80">
              Manual orders created delays, costly errors, and limited visibility. Dispatch teams had no real tracking or status updates.
            </p>
          </div>
          <div className="card">
            <p className="text-xs uppercase tracking-[0.3em] text-glow/70">Solution</p>
            <p className="mt-4 text-sm text-sand/80">
              Kotlin with MVVM and Clean Architecture, powered by Firebase and REST APIs for real-time order status and push notifications.
            </p>
          </div>
          <div className="card">
            <p className="text-xs uppercase tracking-[0.3em] text-glow/70">Impact</p>
            <p className="mt-4 text-sm text-sand/80">
              Improved delivery efficiency, reduced errors, and created a smoother customer experience with continuous tracking.
            </p>
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-16">
        <SectionHeader
          eyebrow="Testimonials"
          title="What collaborators say"
          description="Editable placeholders ready for client feedback."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {testimonials.map((item) => (
            <TestimonialCard key={item.quote} {...item} />
          ))}
        </div>
      </section>

      <section id="contact" className="py-16">
        <div className="card flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-xl">
            <p className="section-title">Let’s Build</p>
            <h2 className="mt-3 text-3xl font-semibold text-sand md:text-4xl">
              Ready to launch a high-performance Android experience?
            </h2>
            <p className="mt-4 text-sm text-sand/70">
              Share the vision, the timeline, and the success metrics. I’ll help shape the roadmap and deliver a reliable Android product.
            </p>
          </div>
          <div className="flex flex-wrap gap-4">
            <Link href="/contact" className="btn btn-primary">
              Contact
            </Link>
            <Link href="/projects" className="btn btn-ghost">
              View Projects
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
