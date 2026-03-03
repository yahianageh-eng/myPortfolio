import SectionHeader from "@/components/SectionHeader";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-6xl px-6 py-20">
      <SectionHeader
        eyebrow="Contact"
        title="Let’s build your Android app"
        description="Share the scope, your timeline, and any existing designs. I’ll respond with a clear plan and next steps."
      />
      <div className="mt-10 grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
        <ContactForm />
        <div className="card">
          <p className="text-xs uppercase tracking-[0.3em] text-glow/70">Quick Notes</p>
          <ul className="mt-6 space-y-4 text-sm text-sand/70">
            <li>Preferred stack: Kotlin, MVVM, Clean Architecture.</li>
            <li>Timezone: Egypt (EET).</li>
            <li>Scope options: new build, rebuild, or performance tune-up.</li>
          </ul>
        </div>
      </div>
    </main>
  );
}
