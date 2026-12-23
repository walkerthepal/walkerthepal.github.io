interface Project {
  title: string;
  context: string;
  stack: string;
  description: string;
}

const projects: Project[] = [
  {
    title: 'Guitar Tuner',
    context: 'Personal',
    stack: 'Go, Kotlin, JNI, React',
    description:
      'Cross-platform tuner built out of frustration with the options in app stores. A Go pitch-detection engine compiles to a C shared library that Android calls over JNI.',
  },
  {
    title: 'Audio Plugins',
    context: 'Personal',
    stack: 'Rust, nih-plug, CLAP/VST3',
    description:
      'Real-time audio plugins written for strict latency budgets, with no allocation on the audio thread.',
  },
  {
    title: 'Thread-Safe Storage Engine',
    context: 'Georgia Tech',
    stack: 'C++',
    description:
      'Flat-file database storage layer with mutex-guarded concurrent access, referential integrity checks, and crash-safe atomic writes, built to a 2-second CPU and 25 MB memory budget.',
  },
  {
    title: 'BGP Routing Measurement',
    context: 'Georgia Tech',
    stack: 'Python, PyBGPStream',
    description:
      'Processes 1M+ BGP routing records per run to track announcements, withdrawals, AS paths, and the blackholing events used for DDoS mitigation.',
  },
  {
    title: 'SDN Firewall',
    context: 'Georgia Tech',
    stack: 'Python, POX, OpenFlow, Mininet',
    description:
      'Firewall policy on an OpenFlow controller for a multi-subnet topology, filtering traffic by CIDR range, MAC/IP address, and protocol.',
  },
  {
    title: 'Uploader',
    context: 'Personal',
    stack: 'Go, HTMX',
    description:
      'Uploads short-form video to YouTube, Instagram, and TikTok at the same time, working with the Google Cloud, Meta, and TikTok APIs.',
  },
  {
    title: 'Wordwell',
    context: 'Personal',
    stack: 'Kotlin, Room (SQLite)',
    description:
      'Android word games: word searches, crosswords, and a Wordle clone, backed by an on-device dictionary.',
  },
  {
    title: 'JobCompare',
    context: 'Georgia Tech',
    stack: 'Android',
    description:
      'Android app that ranks job offers against each other using weights you set for each attribute.',
  },
  {
    title: 'This Website',
    context: 'Personal',
    stack: 'React, TypeScript, Vite',
    description: 'Single-page portfolio hosted on GitHub Pages, with my own artwork as the backdrop.',
  },
];

const Projects = () => (
  <section id="projects">
    <h2>Projects</h2>
    <div className="grid">
      {projects.map((project) => (
        <article key={project.title} className="card project">
          <h3>{project.title}</h3>
          <p className="organization">{project.context} · {project.stack}</p>
          <p>{project.description}</p>
        </article>
      ))}
    </div>
  </section>
);

export default Projects;
