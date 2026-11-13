const disciplines = ["Artificial intelligence", "Software engineering", "Computer vision", "Connected systems", "Robotics & drones"];

export function FlightLab() {
  return <>
    <div className="discipline-marquee" aria-label={disciplines.join(", ")} suppressHydrationWarning><div className="marquee-track" aria-hidden="true">{[0,1].map(copy=><div className="marquee-group" key={copy}>{disciplines.map(item=><span key={item}>{item}<span className="marquee-star">✳</span></span>)}</div>)}</div></div>
  </>;
}
