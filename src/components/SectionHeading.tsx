export function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div className="mb-10 max-w-2xl">
      <p className="eyebrow">{label}</p>
      <h2 className="mt-4 text-3xl font-bold tracking-tight md:text-5xl">{title}</h2>
    </div>
  );
}
