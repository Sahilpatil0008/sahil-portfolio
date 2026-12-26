import { useState } from "react";

const SHOTS = [
  { id: "groups", src: "/work/fifa-groups.webp", label: "Groups", alt: "Group stage page with tables for groups A to F, showing points, goal difference and form" },
  { id: "bracket", src: "/work/fifa-bracket.webp", label: "Bracket", alt: "Knockout bracket page listing the teams that advance from each group" },
  { id: "stats", src: "/work/fifa-stats.webp", label: "Stats", alt: "Statistics page with the golden boot table and top assists" },
];

export default function Screens() {
  const [i, setI] = useState(0);
  return (
    <div className="screens">
      <div className="screens-frame">
        {SHOTS.map((s, n) => (
          <img
            key={s.id}
            src={s.src}
            alt={s.alt}
            width={1920}
            height={1200}
            loading="lazy"
            hidden={n !== i}
          />
        ))}
      </div>
      <div className="screens-tabs" role="group" aria-label="Choose a page of the site">
        {SHOTS.map((s, n) => (
          <button key={s.id} aria-pressed={n === i} onClick={() => setI(n)}>
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
