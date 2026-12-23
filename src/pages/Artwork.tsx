import { useEffect, useRef, useState } from 'react';

const thumbs = import.meta.glob<string>('../assets/artwork-web/*-thumb.webp', {
  eager: true, query: '?url', import: 'default',
});
const fulls = import.meta.glob<string>('../assets/artwork-web/*-full.webp', {
  eager: true, query: '?url', import: 'default',
});

const pieces = [
  { file: 'passion', title: 'Passion' },
  { file: 'papaya-tree', title: 'Papaya Tree' },
  { file: 'papaya-tree-bw', title: 'Papaya Tree (B&W)' },
  { file: 'purple', title: 'Purple' },
  { file: 'clump', title: 'Clump' },
  { file: 'jupiter', title: 'Jupiter' },
  { file: 'white-flower', title: 'White Flower' },
  { file: 'purple-spike', title: 'Purple Spike' },
  { file: 'bliss', title: 'Bliss' },
].map(({ file, title }) => ({
  title,
  thumb: thumbs[`../assets/artwork-web/${file}-thumb.webp`],
  full: fulls[`../assets/artwork-web/${file}-full.webp`],
}));

const Artwork = () => {
  const [selected, setSelected] = useState<(typeof pieces)[number] | null>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (selected) dialogRef.current?.showModal();
  }, [selected]);

  return (
    <section id="artwork">
      <h2>Artwork</h2>
      <p className="card section-intro">
        Made with the pixelsort Python project and GIMP, 2022 – 2025.
      </p>
      <div className="grid">
        {pieces.map((piece) => (
          <button
            key={piece.title}
            type="button"
            className="card gallery-item"
            onClick={() => setSelected(piece)}
          >
            <img src={piece.thumb} alt="" width={640} height={640} loading="lazy" decoding="async" />
            <span>{piece.title}</span>
          </button>
        ))}
      </div>

      {/* Escape closes the dialog natively; clicking anywhere closes it too. */}
      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-label={selected?.title}
        onClick={() => dialogRef.current?.close()}
        onClose={() => setSelected(null)}
      >
        {selected && (
          <>
            {/* The cached thumbnail shows instantly while the full image loads. */}
            <img
              src={selected.full}
              alt={selected.title}
              style={{ backgroundImage: `url("${selected.thumb}")` }}
            />
            <button type="button" className="close-button" aria-label="Close">×</button>
          </>
        )}
      </dialog>
    </section>
  );
};

export default Artwork;
