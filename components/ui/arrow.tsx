type ArrowProps = {
  direction?: "diagonal" | "down" | "right";
  className?: string;
};

export function Arrow({ direction = "diagonal", className = "" }: ArrowProps) {
  const paths = {
    diagonal: "M5 19 19 5M5 5h14v14",
    down: "M12 4v16m-7-7 7 7 7-7",
    right: "M4 12h16m-7-7 7 7-7 7",
  };

  return (
    <svg aria-hidden="true" className={className} width="20" height="20" viewBox="0 0 24 24" fill="none">
      <path d={paths[direction]} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
