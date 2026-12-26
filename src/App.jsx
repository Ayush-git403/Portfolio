import { useState } from "react";
import useApi from "./useApi.js";
import curated from "./projects.js";
import Calendar from "./Calendar.jsx";
import { Reveal, CountUp, Typer } from "./motion.jsx";
import WhatIDo from "./WhatIDo.jsx";
import About from "./About.jsx";

const roles = ["real-time apps.", "REST APIs.", "LLM-powered features.", "full stack products."];
const link = { target: "_blank", rel: "noopener" };

function merge(repos) {
  const known = curated.map(([name, repo, desc, stack, live]) => {
    const r = repos?.find((x) => x.name === repo);
    return { name, desc, stack, live, url: `https://github.com/Ayush-git403/${repo}`, repo, ...(r && { pushed: r.pushed, stars: r.stars }) };
  });
  const extra = (repos ?? [])
    .filter((r) => !r.fork && !["ayush-git403", "portfolio"].includes(r.name.toLowerCase()) && !known.some((k) => k.repo === r.name))
    .map((r) => ({ ...r, repo: r.name, desc: r.desc ?? "", stack: r.lang ?? "" }));
  return [...extra, ...known];
}

export default function App() {
  const gh = useApi("/api/github");
  const lc = useApi("/api/leetcode");
  const [tag, setTag] = useState("All");
  const projects = merge(gh.data?.repos).filter((p) => tag === "All" || p.stack.includes(tag));
  const toggle = () => {
    const root = document.documentElement;
    const dark = root.dataset.theme ? root.dataset.theme === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    root.dataset.theme = dark ? "light" : "dark";
  };

  return (
    <main>
      <div className="progress" />
      <div className="blobs" aria-hidden="true"><span /><span /><span /></div>
      <header>
        <h1>Ayushman Srivastava</h1>
        <p className="role">I build <Typer words={roles} /></p>
        <p className="lead">Full stack developer and final-year B.Tech CSE student.</p>
        <nav>
          <a href="#what">What I do</a><a href="#projects">Projects</a><a href="#github">GitHub</a><a href="#leetcode">LeetCode</a><a href="#about">Experience</a>
          <a href="mailto:ayushmansriv622@gmail.com">Email me</a>
          <a href="http://www.linkedin.com/in/ayushmaan-srivastava-344044326" {...link}>LinkedIn</a>
          <button onClick={toggle}>Switch theme</button>
        </nav>
      </header>

      <WhatIDo />

      <section id="projects">
        <h2>Projects</h2>
        <div className="f">
          {["All", "React", "Node.js", "PostgreSQL", "MongoDB", "Python"].map((t) => (
            <button key={t} aria-pressed={tag === t} onClick={() => setTag(t)}>{t}</button>
          ))}
        </div>
        <div className="grid">
        {projects.map((p, i) => (
          <Reveal as="article" className="p" key={`${tag}-${p.repo}`} style={{ "--h": (i * 67 + 250) % 360, "--d": `${(i % 2) * 120}ms` }}>
            <h3>{p.name}</h3>
            <div>
              <p>{p.desc}</p>
              <p className="mu">{p.stack}</p>
              {p.pushed && <p className="mu">Updated {new Date(p.pushed).toLocaleDateString("en-IN", { dateStyle: "medium" })}{p.stars > 0 && `, ${p.stars} stars`}</p>}
              <a href={p.url} {...link}>Code</a>
              {p.live && <a href={p.live} {...link}>Live demo</a>}
            </div>
          </Reveal>
        ))}
        </div>
      </section>

      <Reveal as="section" id="github">
        <Calendar days={gh.data?.days} />
        <a href="https://github.com/Ayush-git403" {...link}>View GitHub profile</a>
      </Reveal>

      <Reveal as="section" id="leetcode">
        <h2>LeetCode</h2>
        {lc.loading && <p>Loading LeetCode stats…</p>}
        {lc.data && (
          <>
            <div className="stats">
              {lc.data.solved.map((s) => <div key={s.difficulty}><CountUp to={s.count} />{s.difficulty === "All" ? "Solved" : s.difficulty}</div>)}
              <div><CountUp to={lc.data.ranking} />Rank</div>
              {lc.data.contest && <div><CountUp to={Math.round(lc.data.contest.rating)} />Contest rating</div>}
            </div>
            {lc.data.badges.length > 0 && <p>Badges: {lc.data.badges.join(", ")}</p>}
          </>
        )}
        {!lc.loading && !lc.data && <p>Stats couldn’t load right now.</p>}
        <a href="https://leetcode.com/u/Ayushman32/" {...link}>View LeetCode profile</a>
      </Reveal>

      <About />
    </main>
  );
}
