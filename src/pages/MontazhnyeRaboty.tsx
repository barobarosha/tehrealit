import { useState } from 'react';
import Recommendations from '../components/Recommendations';
import Lightbox from '../components/Lightbox';

const MONTAZH_IMAGES = Array.from({ length: 13 }, (_, i) => ({
  src: import.meta.env.BASE_URL + `images/montazh/montaj_${i + 1}.JPG`,
  alt: `Монтаж фасада — фото ${i + 1}`,
}));

export default function MontazhnyeRaboty() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <>
      <div className="bg-[hsl(var(--muted))] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading font-bold text-3xl lg:text-5xl mb-4">Монтажные работы</h1>
          <div className="max-w-3xl space-y-4 text-lg text-[hsl(var(--muted-foreground))] leading-relaxed">
            <p>
              Наши монтажники профессионально смонтируют ваш фасад любой сложности — от небольших
              пристроек и коттеджей до многоэтажных зданий и промышленных объектов.
            </p>
            <p>
              Работаем по проекту и без него: выезжаем на замер, подбираем подсистему, монтируем
              фасадные кассеты, алюминиевые композитные панели, профнастил, доборные элементы и корзины
              для кондиционеров. Строго соблюдаем технологию, сроки и требования безопасности —
              и даём гарантию на монтажные работы.
            </p>
            <p>
              Выезжаем на объекты по Москве и Московской области, возможен выезд в другие регионы.
              Позвоните — рассчитаем стоимость монтажа по вашим размерам.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <h2 className="font-heading font-bold text-2xl mb-6">Фото с объектов</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {MONTAZH_IMAGES.map((img, i) => (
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
      </div>

      {lightbox !== null && (
        <Lightbox
          images={MONTAZH_IMAGES}
          index={lightbox}
          onClose={() => setLightbox(null)}
          onIndexChange={setLightbox}
        />
      )}

      <Recommendations exclude="/montazhnye-raboty" />
    </>
  );
}