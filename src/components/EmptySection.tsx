interface EmptySectionProps {
  id: string;
  label: string;
}

export function EmptySection({ id, label }: EmptySectionProps) {
  return (
    <section
      id={id}
      aria-label={label}
      className="relative min-h-[calc(100vh-84px)] w-full overflow-hidden bg-[#090B10]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_52%_48%_at_50%_28%,rgba(28,66,160,0.14)_0%,rgba(15,31,78,0.06)_48%,rgba(9,11,16,0)_76%)]"
      />
    </section>
  );
}
