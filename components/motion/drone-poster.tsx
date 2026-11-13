export function DronePoster() {
  return <svg className="scroll-scene-fallback" viewBox="0 0 640 520" preserveAspectRatio="xMidYMid meet">
    <ellipse cx="320" cy="410" rx="168" ry="20" fill="#050709" opacity=".65" />
    <g strokeLinejoin="round" strokeLinecap="round">
      <g fill="none" stroke="#8093a5" strokeWidth="7"><path d="m278 282-8 72 95 37M364 247l12 65 89 34" /><path d="m242 343 135 51M350 305l126 46" strokeWidth="9" /></g>
      <g stroke="#526779" strokeWidth="17"><path d="m305 240-126-57m159 43 109-83m-142 99-136 58m176-51 139 57" /></g>
      <g fill="#718698" stroke="#a5b4c0" strokeWidth="2">
        {[[179,183],[447,143],[169,300],[484,306]].map(([x,y]) => <g key={`${x}-${y}`}><path d={`M${x-17} ${y}v22q17 13 34 0v-22Z`} fill="#344654" /><ellipse cx={x} cy={y} rx="18" ry="9" /><ellipse cx={x} cy={y-8} rx="9" ry="5" fill="#c8d1d6" /></g>)}
      </g>
      <g fill="#a2b2be" stroke="#c2cbd2" strokeWidth="1">
        <ellipse cx="179" cy="173" rx="79" ry="9" transform="rotate(-15 179 173)" />
        <ellipse cx="447" cy="133" rx="78" ry="9" transform="rotate(15 447 133)" />
        <ellipse cx="169" cy="290" rx="82" ry="10" transform="rotate(15 169 290)" />
        <ellipse cx="484" cy="296" rx="80" ry="10" transform="rotate(-15 484 296)" />
      </g>
      <g className="assembly-poster-lower"><path d="m274 248 66-26 48 34-69 32Z" fill="#334653" /><path d="m274 248 45 40 69-32v21l-68 31-46-40Z" fill="#25343f" /></g>
      <path d="M264 218q35-34 73-20l51 34q23 24-8 43l-38 22q-24 10-46-10l-40-32q-14-18 8-37Z" fill="#667f92" stroke="#91a6b6" strokeWidth="2" />
      <g className="assembly-poster-upper"><path d="M272 218q33-25 62-13l42 29q16 16-8 28l-29 15q-16 7-31-5l-36-29q-14-13 0-25Z" fill="#c7d0d5" /><path d="m304 217 15-6 37 24-16 8Z" fill="#4b6172" /></g>
      <path d="m290 277 29 15v29l-29-13Z" fill="#243641" stroke="#7b93a7" strokeWidth="2" /><ellipse cx="304" cy="304" rx="10" ry="12" fill="#0c202e" stroke="#a6bbc9" strokeWidth="3" />
      <g fill="#e0e5e7">{[[179,173],[447,133],[169,290],[484,296]].map(([x,y]) => <ellipse key={x} cx={x} cy={y} rx="6" ry="4" />)}</g>
    </g>
  </svg>;
}
