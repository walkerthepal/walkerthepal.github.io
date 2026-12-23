import jupiter from '../assets/artwork-web/jupiter-thumb.webp';

const Home = () => (
  <section id="home" className="hero">
    <div className="card hero-content">
      <h1>Walker Phillips</h1>
      <p className="hero-role">Data &amp; Backend Engineer</p>
      <p className="hero-summary">
        I build data platforms and the services around them: Databricks lakehouses,
        PySpark pipelines, and event-driven .NET microservices on Azure.
      </p>
      <p className="hero-meta">Raleigh, NC · M.S. Computer Science candidate at Georgia Tech</p>
      <div className="hero-links">
        <a className="button primary" href="mailto:walker.a.phillips@gmail.com">Email me</a>
        <a className="button" href="https://www.linkedin.com/in/walker-phillips-6b5b24184/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a className="button" href="https://github.com/walkerthepal" target="_blank" rel="noopener noreferrer">GitHub</a>
      </div>
    </div>
    <img className="hero-image" src={jupiter} width={640} height={640} alt="Jupiter, a pixel-sorted green and blue planet" />
  </section>
);

export default Home;
