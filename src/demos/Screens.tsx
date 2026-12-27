import { useState } from "react";

type Shot = { src: string; label: string; alt: string; height: number };

export const fifaShots: Shot[] = [
  {
    src: "/work/fifa-groups.webp",
    label: "Groups",
    alt: "Group stage page with tables for groups A to F, showing points, goal difference and form",
    height: 1200,
  },
  { src: "/work/fifa-bracket.webp", label: "Bracket", alt: "Knockout bracket page listing the teams that advance from each group", height: 1200 },
  { src: "/work/fifa-stats.webp", label: "Stats", alt: "Statistics page with the golden boot table and top assists", height: 1200 },
];

export const moniShots: Shot[] = [
  {
    src: "/work/moni-home.webp",
    label: "Home",
    alt: "Moni AI home page with one box for any question and cards for chat, images, voice and documents",
    height: 1040,
  },
  { src: "/work/moni-chat.webp", label: "Chat", alt: "Chat page where the assistant explains machine learning in simple terms", height: 1040 },
  { src: "/work/moni-voice.webp", label: "Voice", alt: "Voice page showing an audio file with its transcript and timestamps", height: 1040 },
];

// Every shot is 1920 wide; shots in one set share a height
export default function Screens({ shots }: { shots: Shot[] }) {
  const [i, setI] = useState(0);
  return (
    <div className="screens">
      <div className="screens-frame" style={{ aspectRatio: `1920 / ${shots[0].height}` }}>
        {shots.map((s, n) => (
          <img key={s.src} src={s.src} alt={s.alt} width={1920} height={s.height} loading="lazy" hidden={n !== i} />
        ))}
      </div>
      <div className="screens-tabs" role="group" aria-label="Choose a page of the app">
        {shots.map((s, n) => (
          <button key={s.src} aria-pressed={n === i} onClick={() => setI(n)}>
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}
