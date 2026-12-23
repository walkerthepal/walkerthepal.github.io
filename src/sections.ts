import papayaTreeBW from './assets/artwork-web/papaya-tree-bw-bg.webp';
import papayaTree from './assets/artwork-web/papaya-tree-bg.webp';
import whiteFlower from './assets/artwork-web/white-flower-bg.webp';
import bliss from './assets/artwork-web/bliss-bg.webp';
import purple from './assets/artwork-web/purple-bg.webp';
import clump from './assets/artwork-web/clump-bg.webp';
import passion from './assets/artwork-web/passion-bg.webp';

// Page order. Drives the navbar links and the background behind each section.
export const sections = [
  { id: 'home', label: 'Home', background: papayaTreeBW },
  { id: 'about', label: 'About', background: papayaTree },
  { id: 'experience', label: 'Experience', background: whiteFlower },
  { id: 'projects', label: 'Projects', background: purple },
  { id: 'technical-skills', label: 'Skills', background: clump },
  { id: 'education', label: 'Education', background: bliss },
  { id: 'artwork', label: 'Artwork', background: passion },
];
