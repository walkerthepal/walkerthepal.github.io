import Navbar from './components/Navbar';
import BackgroundTransition from './components/BackgroundTransition';
import Home from './pages/Home';
import About from './pages/About';
import Experience from './pages/Experience';
import Projects from './pages/Projects';
import TechnicalSkills from './pages/TechnicalSkills';
import Education from './pages/Education';
import Artwork from './pages/Artwork';
import { useActiveSection } from './useActiveSection';

function App() {
  const active = useActiveSection();

  return (
    <>
      <BackgroundTransition active={active} />
      <Navbar active={active} />
      <main>
        <Home />
        <About />
        <Experience />
        <Projects />
        <TechnicalSkills />
        <Education />
        <Artwork />
      </main>
    </>
  );
}

export default App;
