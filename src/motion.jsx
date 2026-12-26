import { useEffect, useRef, useState } from "react";

function useSeen() {
  const ref = useRef(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setSeen(true); io.disconnect(); }
    }, { threshold: 0.12 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);
  return [ref, seen];
}

export function Reveal({ as: Tag = "div", className = "", ...props }) {
  const [ref, seen] = useSeen();
  return <Tag ref={ref} className={`reveal ${seen ? "in" : ""} ${className}`} {...props} />;
}

export function CountUp({ to }) {
  const [ref, seen] = useSeen();
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!seen) return;
    let id, start;
    const step = (t) => {
      start ??= t;
      const p = Math.min((t - start) / 1200, 1);
      setN(Math.round(to * (1 - (1 - p) ** 3)));
      if (p < 1) id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
  }, [seen, to]);
  return <b ref={ref}>{n.toLocaleString("en-IN")}</b>;
}

export function Typer({ words }) {
  const [[w, len, dir], set] = useState([0, 0, 1]);
  useEffect(() => {
    const full = len === words[w].length;
    const t = setTimeout(() => {
      if (dir === 1) set(full ? [w, len, -1] : [w, len + 1, 1]);
      else set(len === 0 ? [(w + 1) % words.length, 0, 1] : [w, len - 1, -1]);
    }, dir === 1 && full ? 1500 : dir === 1 ? 80 : 40);
    return () => clearTimeout(t);
  }, [w, len, dir, words]);
  return <span className="typer">{words[w].slice(0, len)}</span>;
}
