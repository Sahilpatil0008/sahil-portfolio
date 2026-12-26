import { useState } from "react";

// Same negotiation rule as the live app (see get_bounds in its app.py).
function bounds(price: number): [number, number] {
  if (price < 5000) return [Math.floor(price * 0.9), Math.floor(price * 1.05)];
  return [Math.floor(price * 0.95), price];
}

const ITEMS = [
  { name: "Badminton racket", price: 2499 },
  { name: "Air conditioner", price: 32990 },
];
const MIN = 0.7;
const MAX = 1.2;
const rupees = (n: number) => "₹" + n.toLocaleString("en-IN");

export default function Haggle() {
  const [item, setItem] = useState(0);
  const [share, setShare] = useState(0.8);
  const { price } = ITEMS[item];
  const [low, high] = bounds(price);
  const offer = Math.round(price * share);
  const state = offer < low ? "low" : offer > high ? "high" : "deal";
  const at = (p: number) => ((p / price - MIN) / (MAX - MIN)) * 100;

  return (
    <div className="haggle" data-state={state}>
      <div className="haggle-items" role="group" aria-label="Product">
        {ITEMS.map((it, i) => (
          <button key={it.name} aria-pressed={i === item} onClick={() => setItem(i)}>
            {it.name}
            <span>{rupees(it.price)}</span>
          </button>
        ))}
      </div>
      <label className="haggle-offer">
        Your offer
        <output>{rupees(offer)}</output>
        <span className="haggle-track">
          <i style={{ left: `${at(low)}%`, right: `${100 - at(high)}%` }} />
          <input
            type="range"
            min={MIN}
            max={MAX}
            step={0.005}
            value={share}
            onChange={(e) => setShare(+e.target.value)}
            aria-valuetext={rupees(offer)}
          />
        </span>
      </label>
      <p className="haggle-reply" aria-live="polite">
        {state === "low" && <>Too low. The least I can take is {rupees(low)}.</>}
        {state === "deal" && <>Deal! It’s yours for {rupees(offer)}.</>}
        {state === "high" && <>Too high. You can pay {rupees(high)} or less.</>}
      </p>
      <p className="demo-note">Drag the offer. The accepted range follows the same rule as the live app; the products are examples.</p>
    </div>
  );
}
