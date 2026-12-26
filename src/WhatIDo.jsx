import { Reveal } from "./motion.jsx";

const areas = [
  { title: "Frontend", h: 265, text: "Responsive interfaces that stay quick and clear, including live screens that update as data arrives.",
    skills: ["React.js", "Next.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Responsive design"] },
  { title: "Backend", h: 330, text: "REST APIs with JWT authentication, real-time features and well-structured databases.",
    skills: ["Node.js", "Express.js", "REST APIs", "Socket.IO", "PostgreSQL", "MongoDB", "MySQL", "Redis"] },
  { title: "System design", h: 190, text: "I like working out how the pieces fit. In SkillMatch, an SQS queue separates resume uploads from AI scoring, so applicants get a response straight away.",
    skills: ["AWS S3", "SQS", "CloudFront", "RDS", "Docker"] },
];

export default function WhatIDo() {
  return (
    <section id="what">
      <h2>What I do</h2>
      <p className="lead">I like building applications end to end, from the screen a person taps to the system design behind it.</p>
      <div className="grid">
        {areas.map((a, i) => (
          <Reveal as="article" className="p" key={a.title} style={{ "--h": a.h, "--d": `${i * 150}ms` }}>
            <h3>{a.title}</h3>
            <p>{a.text}</p>
            <ul className="chips">{a.skills.map((s) => <li key={s}>{s}</li>)}</ul>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
