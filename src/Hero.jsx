import { Typer, CountUp } from "./motion.jsx";

const roles = ["real-time apps.", "REST APIs.", "LLM-powered features.", "full stack products."];
const out = { target: "_blank", rel: "noopener" };

export default function Hero({ days }) {
  const total = days?.reduce((a, d) => a + d.count, 0);
  return (
    <>
      <nav className="bar">
        <a href="#top" className="logo">AS</a>
        {[["what", "What I do"], ["projects", "Projects"], ["github", "GitHub"], ["leetcode", "LeetCode"], ["about", "Experience"]].map(([id, t]) => (
          <a key={id} href={`#${id}`}>{t}</a>
        ))}
      </nav>
      <header id="top">
        <div>
          <h1>Ayushman Srivastava</h1>
          <p className="role">I build <Typer words={roles} /></p>
          <p className="lead">Full stack developer and final-year B.Tech CSE student who enjoys building applications and working through system design.</p>
          <div className="cta">
            <a className="main" href="#projects">View projects</a>
            <a href="mailto:ayushmansriv622@gmail.com">Email me</a>
            <a href="https://github.com/Ayush-git403" {...out}>GitHub</a>
            <a href="http://www.linkedin.com/in/ayushmaan-srivastava-344044326" {...out}>LinkedIn</a>
          </div>
        </div>
        <div className="side">
          <p className="statement">Learning and building apps.</p>
          <p className="with">Experience with</p>
          <ul className="tech">{["React", "Java", "AWS"].map((t) => <li key={t}>{t}</li>)}</ul>
          <div className="stats">
            {total > 0 && <div><CountUp to={total} />contributions this year</div>}
            <div><CountUp to={2} />internships</div>
          </div>
        </div>
      </header>
    </>
  );
}
