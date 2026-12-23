const skillGroups = [
  {
    name: 'Data Engineering',
    skills: ['Apache Spark (PySpark)', 'Pandas', 'Databricks', 'Databricks Workflows', 'Delta Lake', 'Unity Catalog', 'Asset Bundles', 'dbt', 'Data modeling', 'Power BI'],
  },
  {
    name: 'Backend & APIs',
    skills: ['.NET / ABP', 'Django', 'FastAPI', 'Azure Service Bus', 'REST', 'GraphQL', 'Redis'],
  },
  {
    name: 'Languages',
    skills: ['Python', 'SQL', 'C#', 'C++', 'Go', 'Rust', 'Kotlin', 'Swift', 'Java', 'C', 'JavaScript', 'Bash', 'PowerShell'],
  },
  {
    name: 'Cloud & DevOps',
    skills: ['Azure', 'AWS (S3)', 'Docker', 'Git', 'GitHub Actions', 'CI/CD', 'OIDC', 'RBAC'],
  },
  {
    name: 'Databases',
    skills: ['PostgreSQL', 'SQL Server', 'MySQL', 'SQLite'],
  },
  {
    name: 'Frontend & Mobile',
    skills: ['React', 'HTMX', 'Wails', 'Android (JNI)'],
  },
  {
    name: 'AI Tooling',
    skills: ['Claude Code', 'Cursor', 'Codex', 'MCP', 'Pydantic', 'Agentic workflows'],
  },
];

const TechnicalSkills = () => (
  <section id="technical-skills">
    <h2>Technical Skills</h2>
    <dl className="card skills">
      {skillGroups.map((group) => (
        <div key={group.name} className="skill-group">
          <dt>{group.name}</dt>
          <dd>
            {group.skills.map((skill) => (
              <span key={skill} className="tag">{skill}</span>
            ))}
          </dd>
        </div>
      ))}
    </dl>
  </section>
);

export default TechnicalSkills;
