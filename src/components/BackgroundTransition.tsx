import { useEffect, useState } from 'react';
import { sections } from '../sections';

/**
 * One fixed layer per section, crossfaded with opacity only so the work stays
 * on the compositor. Images load when their section is reached or is next up.
 */
const BackgroundTransition = ({ active }: { active: number }) => {
  const [loaded, setLoaded] = useState<ReadonlySet<number>>(() => new Set([0]));

  useEffect(() => {
    const load = () =>
      setLoaded((prev) => new Set([...prev, active, active + 1]));

    // Let the first paint finish before fetching anything below the fold.
    if (active === 0 && document.readyState !== 'complete') {
      window.addEventListener('load', load, { once: true });
      return () => window.removeEventListener('load', load);
    }
    load();
  }, [active]);

  return (
    <div className="background" aria-hidden="true">
      {sections.map(({ id, background }, index) => (
        <div
          key={id}
          className={`background-layer${index === active ? ' visible' : ''}`}
          style={loaded.has(index) ? { backgroundImage: `url("${background}")` } : undefined}
        />
      ))}
    </div>
  );
};

export default BackgroundTransition;
