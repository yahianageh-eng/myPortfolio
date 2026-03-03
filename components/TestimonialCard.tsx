type Props = {
  quote: string;
  name: string;
  role: string;
};

export default function TestimonialCard({ quote, name, role }: Props) {
  return (
    <article className="card">
      <p className="text-sm text-sand/80">“{quote}”</p>
      <div className="mt-6">
        <p className="text-sm font-semibold text-sand">{name}</p>
        <p className="text-xs text-sand/60">{role}</p>
      </div>
    </article>
  );
}
