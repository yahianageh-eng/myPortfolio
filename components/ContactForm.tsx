export default function ContactForm() {
  return (
    <form
      className="grid gap-4"
      action="mailto:yahianageh40@gmail.com"
      method="post"
      encType="text/plain"
    >
      <div className="grid gap-2">
        <label htmlFor="name" className="text-xs uppercase tracking-[0.3em] text-sand/50">
          Name
        </label>
        <input
          id="name"
          name="name"
          placeholder="Your name"
          className="rounded-xl border border-white/10 bg-ink/40 px-4 py-3 text-sm text-sand outline-none transition focus:border-glow/50"
          required
        />
      </div>
      <div className="grid gap-2">
        <label htmlFor="email" className="text-xs uppercase tracking-[0.3em] text-sand/50">
          Email
        </label>
        <input
          id="email"
          type="email"
          name="email"
          placeholder="you@email.com"
          className="rounded-xl border border-white/10 bg-ink/40 px-4 py-3 text-sm text-sand outline-none transition focus:border-glow/50"
          required
        />
      </div>
      <div className="grid gap-2">
        <label htmlFor="message" className="text-xs uppercase tracking-[0.3em] text-sand/50">
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          placeholder="Tell me about your product, timeline, and goals."
          className="rounded-xl border border-white/10 bg-ink/40 px-4 py-3 text-sm text-sand outline-none transition focus:border-glow/50"
          required
        />
      </div>
      <button type="submit" className="btn btn-primary w-full">
        Send Message
      </button>
      <p className="text-xs text-sand/60">
        This form opens your email client via mailto. You can also reach me directly at
        <span className="text-glow"> yahianageh40@gmail.com</span>.
      </p>
    </form>
  );
}
