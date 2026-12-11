import { useState } from 'react';
import { Check, Ruler } from 'lucide-react';
import { siteData } from '../data/content';
import ContactModal from '../components/ContactModal';
import Lightbox from '../components/Lightbox';
import Recommendations from '../components/Recommendations';

const formatPrice = (value: number) => `${value.toLocaleString('ru-RU')} р.`;

// Примеры работ (фото корзин)
const EXAMPLES = [2, 3].map((n) => ({
  src: import.meta.env.BASE_URL + `images/korziny/Korzina_${n}.JPG`,
  alt: `Корзина для кондиционера — пример работ ${n - 1}`,
}));

type CardData = {
  name: string;
  dims: string;
  price: number;
  images: string[];
};

export default function KorzinyDlyaKondicionerov() {
  const card: CardData = siteData.korziny.card;
  const [modalOpen, setModalOpen] = useState(false);
  const [lightbox, setLightbox] = useState<{ images: { src: string; alt: string }[]; index: number } | null>(null);

  return (
    <>
      <div className="bg-[hsl(var(--muted))] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading font-bold text-3xl lg:text-5xl mb-4">{siteData.korziny.title}</h1>
          <p className="text-[hsl(var(--muted-foreground))] max-w-3xl text-lg leading-relaxed whitespace-pre-line">
            {siteData.korziny.intro}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
        {/* Карточка товара */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-[hsl(var(--border))] rounded-lg overflow-hidden flex flex-col md:flex-row">
            {/* Фото слева (клик — полный размер) */}
            <div className="md:w-2/5 lg:w-1/3 shrink-0 bg-[hsl(var(--muted))]">
              <button
                onClick={() => setLightbox({ images: card.images.map((src) => ({ src, alt: card.name })), index: 0 })}
                aria-label="Открыть фото в полном размере"
                className="block w-full h-full cursor-zoom-in"
              >
                <img
                  src={card.images[0]}
                  alt={card.name}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover aspect-square md:aspect-auto"
                />
              </button>
            </div>

            {/* Контент справа */}
            <div className="flex-1 p-5 lg:p-6 flex flex-col">
              <h3 className="font-heading font-semibold text-lg lg:text-xl leading-snug mb-2">{card.name}</h3>

              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-4">
                <span className="font-heading font-bold text-3xl text-[hsl(var(--foreground))]">{formatPrice(card.price)}</span>
                <span className="text-xs text-[hsl(var(--muted-foreground))]">за 1 штуку · любой цвет по RAL</span>
              </div>

              <p className="text-sm text-[hsl(var(--muted-foreground))] mb-4">Размеры: {card.dims}</p>

              <div className="text-sm text-[hsl(var(--muted-foreground))] border-t border-[hsl(var(--border))] pt-3">
                Корзина изготовлена из оцинкованной стали с перфорацией для вентиляции наружного блока.
                Скрывает кондиционер, защищает от осадков и механических повреждений. Порошковая окраска
                в любой цвет по каталогу RAL — в тон фасада. Съёмная панель для обслуживания оборудования.
                Срок изготовления — от 5 рабочих дней.
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  onClick={() => setModalOpen(true)}
                  className="bg-white border border-[hsl(var(--foreground))]/40 text-[hsl(var(--foreground))] px-5 py-2.5 text-sm font-semibold tracking-wide rounded hover:border-[hsl(var(--foreground))] transition-colors"
                >
                  ЗАКАЗАТЬ
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Примеры работ */}
        <section className="max-w-5xl mx-auto">
          <h2 className="font-heading font-bold text-2xl mb-6">Примеры работ</h2>
          <div className="grid grid-cols-2 gap-4">
            {EXAMPLES.map((img, i) => (
              <button
                key={img.src}
                onClick={() => setLightbox({ images: EXAMPLES, index: i })}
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
        </section>

        <section>
          <h2 className="font-heading font-bold text-2xl mb-6">Виды корзин</h2>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {siteData.korziny.types.map((t) => (
              <div key={t.name} className="bg-white border border-[hsl(var(--border))] rounded-lg p-6">
                <h3 className="font-heading font-semibold text-xl mb-3">{t.name}</h3>
                <p className="text-[hsl(var(--muted-foreground))] text-sm leading-relaxed">{t.desc}</p>
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="font-heading font-bold text-2xl mb-6">Преимущества</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {siteData.korziny.advantages.map((a) => (
              <div key={a} className="flex items-start gap-3 bg-white border border-[hsl(var(--border))] rounded-lg p-4">
                <Check size={20} className="text-[hsl(var(--tr-accent))] mt-0.5 shrink-0" />
                <span className="text-sm">{a}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[hsl(var(--border))] rounded-lg p-6">
            <h3 className="font-heading font-semibold text-xl mb-4">Объекты применения</h3>
            <ul className="space-y-2">
              {siteData.korziny.objects.map((o) => (
                <li key={o} className="flex items-center gap-2 text-sm">
                  <span className="w-1.5 h-1.5 bg-[hsl(var(--tr-accent))] rounded-full shrink-0" />
                  {o}
                </li>
              ))}
            </ul>
          </div>
          <div className="bg-white border border-[hsl(var(--border))] rounded-lg p-6 flex flex-col justify-center">
            <Ruler size={32} className="mb-4 text-[hsl(var(--muted-foreground))]" />
            <h3 className="font-heading font-semibold text-xl mb-2">Как заказать</h3>
            <ol className="space-y-2 text-sm text-[hsl(var(--muted-foreground))] mb-6">
              <li>1. Пришлите модель кондиционера или размеры блока</li>
              <li>2. Мы рассчитаем стоимость за 1 день</li>
              <li>3. Изготовим с окраской в выбранный цвет</li>
              <li>4. Доставим по всей России</li>
            </ol>
            <button
              onClick={() => setModalOpen(true)}
              className="bg-white border border-[hsl(var(--foreground))]/40 text-[hsl(var(--foreground))] px-5 py-2.5 font-semibold rounded hover:border-[hsl(var(--foreground))] transition-colors w-fit"
            >
              Связаться
            </button>
          </div>
        </section>
      </div>

      {lightbox !== null && (
        <Lightbox
          images={lightbox.images}
          index={lightbox.index}
          onClose={() => setLightbox(null)}
          onIndexChange={(i) => setLightbox({ ...lightbox, index: i })}
        />
      )}

      <Recommendations exclude="/korziny-dlya-kondicionerov" />
      <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}