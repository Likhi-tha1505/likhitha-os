type SectionHeaderProps = {
  kicker: string;
  title: string;
  level?: 2 | 3;
};

export function SectionHeader({ kicker, title, level = 2 }: SectionHeaderProps) {
  const Heading = level === 3 ? "h3" : "h2";
  return (
    <header className="ui-section-header">
      <span className="ui-section-kicker">{kicker}</span>
      <Heading>{title}</Heading>
    </header>
  );
}
