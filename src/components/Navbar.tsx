import { useEffect, useRef } from 'react';
import { sections } from '../sections';
import ThemeToggle from './ThemeToggle';

const Navbar = ({ active }: { active: number }) => {
  const linksRef = useRef<HTMLDivElement>(null);

  // On narrow screens the links scroll sideways; keep the active one in view.
  useEffect(() => {
    const links = linksRef.current;
    const link = links?.children[active] as HTMLElement | undefined;
    if (!links || !link) return;
    links.scrollTo({
      left: link.offsetLeft - (links.clientWidth - link.offsetWidth) / 2,
    });
  }, [active]);

  return (
    <nav className="navbar" aria-label="Main">
      <a href="#home" className="navbar-brand">Walker Phillips</a>
      <div className="navbar-links" ref={linksRef}>
        {sections.map(({ id, label }, index) => (
          <a
            key={id}
            href={`#${id}`}
            className="nav-link"
            aria-current={index === active ? 'true' : undefined}
          >
            {label}
          </a>
        ))}
      </div>
      <ThemeToggle />
    </nav>
  );
};

export default Navbar;
