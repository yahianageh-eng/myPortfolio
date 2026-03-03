type Props = {
  eyebrow: string;
  title: string;
  description?: string;
};

export default function SectionHeader({ eyebrow, title, description }: Props) {
  return (
    <div className="max-w-2xl">
      <p className="section-title">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold text-sand md:text-4xl">{title}</h2>
      {description ? (
        <p className="mt-4 text-base text-sand/70">{description}</p>
      ) : null}
    </div>
  );
}
