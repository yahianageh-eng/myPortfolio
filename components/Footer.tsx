import Link from "next/link";

const socials = [
  { label: "Email", href: "mailto:yahianageh40@gmail.com" },
  { label: "WhatsApp", href: "https://wa.me/201550402714" },
  { label: "GitHub", href: "https://github.com/yahianageh-eng" },
  { label: "LinkedIn", href: "https://linkedin.com/" }
];

export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 md:flex-row md:items-center">
        <p className="text-sm text-sand/60">
          © 2026 Yahia Abduh. Crafted for resilient Android experiences.
        </p>
        <div className="flex flex-wrap gap-4 text-sm">
          {socials.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-sand/70 transition hover:text-glow"
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
