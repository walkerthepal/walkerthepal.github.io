const jobs = [
  {
    title: 'Data Engineer',
    company: 'Array Corporation, Raleigh, NC',
    dates: 'August 2025 – Present',
    highlights: [
      'Designed Databricks lakehouses on a medallion architecture, with gold-layer star schemas serving 3 teams, 20+ reports, and 20+ dashboards, including C-suite business intelligence.',
      'Built ETL and reverse-ETL pipelines across 15+ source systems, using PySpark for distributed transforms and Pandas for small-batch syncs, orchestrated with Databricks Workflows.',
      'Designed an event-driven .NET microservice (C#, Azure Service Bus, PostgreSQL) that mints and distributes talent identity across every internal system.',
      'Rebuilt CI/CD in GitHub Actions to deploy microservices and Databricks Asset Bundles with OIDC auth instead of stored secrets, cutting deploys from 40+ minutes to under 15.',
      'Administer Unity Catalog governance and PostgreSQL roles and permissions across dev and prod.',
      'Built a ZIP code centroid geocoding system in PostgreSQL, eliminating up to 150 Google Maps API calls per AI agent query.',
    ],
  },
  {
    title: 'Software Engineer',
    company: 'Publix Super Markets, Lakeland, FL',
    dates: 'August 2023 – January 2024',
    highlights: [
      'Maintained 36 on-premises SQL Server servers supporting millions of daily transactions for time tracking and HR systems.',
      'Built regression models on sales and seasonality data to forecast labor demand, sustaining 98% schedule accuracy across 1,200+ locations.',
    ],
  },
  {
    title: 'Associate Software Engineer',
    company: 'Publix Super Markets, Lakeland, FL',
    dates: 'March 2022 – August 2023',
    highlights: [
      'Automated recurring and ad-hoc reporting with PowerShell and T-SQL, cutting turnaround from a 2-week window to 4 hours.',
      'Provided Tier 3 on-call production support for .NET time clock and retail weighing systems on Windows Server.',
    ],
  },
  {
    title: 'Junior Software Engineer',
    company: 'ModernCanna, Lakeland, FL',
    dates: 'February 2021 – March 2022',
    highlights: [
      'Built a Python orchestration tool that automated client deliverable pipelines on AWS S3, replacing manual project-management steps.',
      'Automated mass spectrometry result calculations with Python and Pandas, cutting error rates 50% for targeted operations.',
      'Rebuilt a legacy WordPress site as a new platform on GraphQL, Redis, and MySQL, improving page load speed and streamlining content updates.',
    ],
  },
];

const Experience = () => (
  <section id="experience">
    <h2>Experience</h2>
    <div className="stack">
      {jobs.map((job) => (
        <article key={job.dates} className="card">
          <header className="entry-header">
            <h3>{job.title}</h3>
            <span className="dates">{job.dates}</span>
            <p className="organization">{job.company}</p>
          </header>
          <ul>
            {job.highlights.map((highlight) => (
              <li key={highlight}>{highlight}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>
  </section>
);

export default Experience;
