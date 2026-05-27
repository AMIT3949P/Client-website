interface Props {
  tag: string;
  title: React.ReactNode;
  description?: string;
}

const SectionHeader = ({ tag, title, description }: Props) => (
  <div className="text-center mb-14">
    <span className="inline-block font-mono text-primary text-[0.72rem] tracking-[3px] mb-2">
      {">"} {tag}
    </span>
    <h2 className="font-display text-[clamp(1.6rem,3vw,2.4rem)] font-black leading-[1.15] mb-3">
      {title}
    </h2>
    {description && (
      <p className="text-muted-foreground max-w-[580px] mx-auto leading-relaxed text-base">
        {description}
      </p>
    )}
    <div className="neon-line" />
  </div>
);

export default SectionHeader;
