const About = () => (
  <section id="about">
    <h2>About Me</h2>
    <div className="card prose">
      <p>
        I’m a Data Engineer at Array Corporation, where I build the Databricks lakehouse that
        takes data from more than fifteen source systems and turns it into gold-layer star
        schemas used by three teams and over forty dashboards and reports. Much of my work is
        backend, too: I built the .NET microservice that mints a single talent identity from
        Azure Service Bus events and distributes it to every internal system.
      </p>
      <p>
        Before Array, I was promoted from Associate Software Engineer to Software Engineer at
        Publix. I maintained 36 on-premises SQL Server servers handling millions of daily
        transactions, cut a recurring reporting cycle from a two-week window to four hours, and
        built labor-forecasting models that held 98% schedule accuracy across more than 1,200
        locations.
      </p>
      <p>
        I’m also finishing an M.S. in Computer Science at Georgia Tech, focused on distributed
        systems and networking. I use Claude Code and Cursor every day and treat them like any
        other engineering tool: project context and rules files up front, every diff reviewed
        before it ships.
      </p>
      <p>
        Outside work, I write real-time audio plugins in Rust, where the audio thread can’t
        allocate and latency budgets are strict, and I make the pixel-sorted artwork you see
        behind this page.
      </p>
    </div>
  </section>
);

export default About;
