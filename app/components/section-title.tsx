interface Props {
  children: React.ReactNode;
}

/** The heading of a section of Home or of the About page, with its square in the accent colour. */
export function SectionTitle({ children }: Props) {
  return (
    <h2 className="flex items-center gap-3 mb-6 font-semibold text-[28px] leading-[1.15] tracking-[-0.03em] text-slate-950">
      <span aria-hidden="true" className="size-2.5 shrink-0 bg-accent" />
      {children}
    </h2>
  );
}
