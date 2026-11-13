export function SectionHeading({ index, eyebrow, title, id }: { index: string; eyebrow: string; title: string; id: string }) {
  return (
    <div className="section-heading">
      <div className="section-kicker"><span className="section-index">{index}</span><span className="eyebrow">{eyebrow}</span></div>
      <h2 id={id}>{title.split(" ").map((word, index) => <span key={`${word}-${index}`}><span className="heading-word">{word}</span>{" "}</span>)}</h2>
    </div>
  );
}
