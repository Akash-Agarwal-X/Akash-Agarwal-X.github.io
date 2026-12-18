import { profile } from "../../data/profile";

function SkillCard({ title, items }) {
  return (
    <div className="skill-card">
      <h3>{title}</h3>
      <div className="pill-row">
        {items.map((item) => (
          <span key={item} className="pill">
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export function Skills() {
  const { languages, backend, cloud, data, quality, aiAssist } = profile.skills;
  return (
    <section className="section" id="skills" aria-labelledby="skills-heading">
      <div className="section__inner">
        <h2 className="section__title" id="skills-heading">
          Technical skills
        </h2>
        <p className="section__lede">
          Backend and distributed systems in Java, Python, TypeScript and Go, AI agents and
          retrieval, and the AWS, GCP and Azure tooling to ship and run them in production.
        </p>
        <div className="skill-grid">
          <SkillCard title="Languages" items={languages} />
          <SkillCard title="Backend & distributed systems" items={backend} />
          <SkillCard title="Cloud & infrastructure" items={cloud} />
          <SkillCard title="Data & observability" items={data} />
          <SkillCard title="Quality & full-stack" items={quality} />
          <SkillCard title="AI & LLMs" items={aiAssist} />
        </div>
      </div>
    </section>
  );
}
