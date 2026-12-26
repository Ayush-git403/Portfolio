import { useState } from "react";
import snap from "./snapshot.json";

const start = Date.parse(snap.from + "T00:00Z");
const saved = snap.c.map((count, i) => ({
  date: new Date(start + i * 864e5).toISOString().slice(0, 10), count, level: Number(snap.l[i]),
}));
const month = (d) => new Date(d + "T00:00Z").toLocaleString("en", { month: "short", timeZone: "UTC" });
const label = (d) => `${d.count || "No"} contribution${d.count === 1 ? "" : "s"} on ${d.date}`;
const color = (l) => (l ? { background: `var(--l${l})` } : undefined);

export default function Calendar({ days }) {
  const [tip, setTip] = useState("Hover or tap a square to see that day.");
  const list = days ?? saved;
  const off = new Date(list[0].date + "T00:00Z").getUTCDay();
  const months = [];
  let last, lastCol = -9;
  list.forEach((d, n) => {
    if (n && (n + off) % 7) return;
    const col = Math.floor((n + off) / 7) + 2, m = month(d.date);
    if (m !== last && col - lastCol > 2) { months.push({ m, col }); lastCol = col; }
    last = m;
  });
  return (
    <>
      <h2>{list.reduce((a, d) => a + d.count, 0)} contributions in the last year</h2>
      <div className="box">
        <div id="cal" ref={(el) => el && (el.parentElement.scrollLeft = 9999)}>
          {["Mon", "Wed", "Fri"].map((d, i) => <span className="t" key={d} style={{ gridRow: 3 + i * 2, gridColumn: 1 }}>{d}</span>)}
          {months.map(({ m, col }) => <span className="t" key={col} style={{ gridRow: 1, gridColumn: col }}>{m}</span>)}
          {list.map((d, n) => (
            <i key={d.date} title={label(d)} onMouseEnter={() => setTip(label(d))} onClick={() => setTip(label(d))}
              style={{ gridRow: ((n + off) % 7) + 2, gridColumn: Math.floor((n + off) / 7) + 2, "--c": Math.floor((n + off) / 7), ...color(d.level) }} />
          ))}
        </div>
        <div className="leg">Less {[0, 1, 2, 3, 4].map((l) => <i key={l} style={color(l)} />)} More</div>
      </div>
      <div id="tip">{tip}</div>
      {!days && <p className="mu">Showing a saved copy from 26 December 2026.</p>}
    </>
  );
}
