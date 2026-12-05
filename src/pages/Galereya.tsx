import { useState } from 'react';
import { siteData } from '../data/content';
import Recommendations from '../components/Recommendations';
import Lightbox from '../components/Lightbox';

// СКОЛЬКО ФОТО В ПАПКЕ: файлы galereya_000.jpg ... galereya_(TOTAL-1).jpg
// Если файлов 116 (000-115) — поменяйте 117 на 116
const TOTAL = 117;
const PAGE = 24; // сколько фото показывать за раз

const IMAGES = Array.from({ length: TOTAL }, (_, i) => ({
  src: import.meta.env.BASE_URL + `images/galereya/galereya_${String(i).padStart(3, '0')}.jpg`,
  alt: `Выполненный объект — фото ${i + 1}`,
}));

export default function Galereya() {
  const [visible, setVisible] = useState(PAGE);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const shown = IMAGES.slice(0, visible);

  return (
    <>
      <div className="bg-[hsl(var(--muted))] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading font-bold text-3xl lg:text-5xl mb-4">{siteData.gallery.title}</h1>
          <p className="text-[hsl(var(--muted-foreground))] max-w-2xl text-lg">{siteData.gallery.description}</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {shown.map((img, i) => (
            <button
              key={img.src}
              onClick={() => setLightbox(i)}
              aria-label={`Открыть фото ${i + 1}`}
              className="overflow-hidden rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--muted))] text-left cursor-zoom-in"
            >
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] object-cover hover:scale-105 transition-transform duration-500"
              />
            </button>
          ))}
        </div>

        {visible < IMAGES.length && (
          <div className="text-center mt-10">
            <button
              onClick={() => setVisible((v) => Math.min(v + PAGE, IMAGES.length))}
              className="bg-white border border-[hsl(var(--foreground))]/40 text-[hsl(var(--foreground))] px-8 py-3 font-semibold rounded hover:border-[hsl(var(--foreground))] transition-colors"
            >
              Показать ещё
            </button>
          </div>
        )}
      </div>

      {lightbox !== null && (
        <Lightbox
          images={IMAGES}
          index={lightbox}
          onClose={() => setLightbox(null)}
          onIndexChange={setLightbox}
        />
      )}

      <Recommendations exclude="/galereya" />
    </>
  );
}