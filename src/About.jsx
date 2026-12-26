import { Reveal } from "./motion.jsx";
export default function About() {
  return (<div className="about">
<Reveal as="section" id="about"><h2>Experience</h2>
<h3>AI/ML intern, MNNIT Allahabad</h3><p><span class="mu">June to July 2026.</span> Built a house price prediction system, compared three regression models and deployed it with Streamlit.</p>
<h3>Java development intern, Cognifyz Technologies</h3><p><span class="mu">March to April 2026, remote.</span> Built Java utilities and file-based applications with validation and error recovery.</p></Reveal>
<Reveal as="section"><h2>Achievements</h2><ul><li>Qualified Round 1, Infosys HackWithInfy (April 2026)</li><li>Qualified Round 1, Adobe India Hackathon (July 2025)</li><li>MongoDB CRUD Operations certification (January 2026)</li><li>Guvi HCL Python certification (August 2025)</li></ul></Reveal>
<Reveal as="section"><h2>Skills and education</h2><p><b>Languages:</b> Java, JavaScript, Python, C, SQL<br /><b>Web:</b> React, Next.js, Node.js, Express, REST, JWT<br /><b>Data:</b> PostgreSQL, MySQL, MongoDB, Redis<br /><b>AI:</b> LLMs, RAG, vector embeddings<br /><b>Tools:</b> AWS, Docker, Git, Postman, Vercel, Render</p>
<p>B.Tech in Computer Science and Engineering, United College of Engineering and Research, Prayagraj (2023 to present), CGPA 7.24<br />Class XII (CBSE), Kendriya Vidyalaya, P.DDU, 80.33%</p></Reveal>
  </div>);
}
