import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { siteData } from '../data/content';
import ContactModal from '../components/ContactModal';
import Lightbox from '../components/Lightbox';

const formatPrice = (value: number) => `${value.toLocaleString('ru-RU')} р.`;

// Фото доборного элемента
const CARD_IMAGES = [
  { src: import.meta.env.BASE_URL + 'images/dobornye/dobor_2.JPG', alt: 'Фасонные элементы из оцинкованной стали' },
];

type CardData = {
  name: string;
  prices: Record<string, number>;
  image: string;
  thicknesses: string[];
  sizeLabel: string;
  sizes: string[];
};

export default function DobornyeElementy() {
  const card: CardData = siteData.dobornyeElementy.card;
  const [thickness, setThickness] = useState(card.thicknesses[0]);
  const [size, setSize] = useState(card.sizes[0]);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [slide, setSlide] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const prevSlide = () => setSlide((s) => (s - 1 + CARD_IMAGES.length) % CARD_IMAGES.length);
  const nextSlide = () => setSlide((s) => (s + 1) % CARD_IMAGES.length);

  // Цена зависит от выбранной толщины металла
  const price = card.prices[thickness] ?? card.prices[card.thicknesses[0]];

  return (
    <>
      <div className="bg-[hsl(var(--muted))] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading font-bold text-3xl lg:text-5xl mb-4">{siteData.dobornyeElementy.title}</h1>
          <p className="text-[hsl(var(--muted-foreground))] max-w-3xl text-lg leading-relaxed whitespace-pre-line">
            {siteData.dobornyeElementy.intro}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Карточка: фото слева, опции справа */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-white border border-[hsl(var(--border))] rounded-lg overflow-hidden flex flex-col md:flex-row">
            {/* Фото слева (клик — полный размер) */}
            <div className="md:w-2/5 shrink-0 bg-[hsl(var(--muted))] flex flex-col">
              <div className="relative flex-1">
                <button
                  onClick={() => setLightbox(slide)}
                  aria-label="Открыть фото в полном размере"
                  className="block w-full h-full cursor-zoom-in"
                >
                  <img
                    src={CARD_IMAGES[slide].src}
                    alt={CARD_IMAGES[slide].alt}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover aspect-[4/3] md:aspect-auto"
                  />
                </button>
                {CARD_IMAGES.length > 1 && (
                  <>
                    <button
                      onClick={prevSlide}
                      aria-label="Предыдущее фото"
                      className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 border border-[hsl(var(--border))] rounded-full flex items-center justify-center hover:border-[hsl(var(--foreground))]/40 transition-colors"
                    >
                      <ChevronLeft size={16} />
                    </button>
                    <button
                      onClick={nextSlide}
                      aria-label="Следующее фото"
                      className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 border border-[hsl(var(--border))] rounded-full flex items-center justify-center hover:border-[hsl(var(--foreground))]/40 transition-colors"
                    >
                      <ChevronRight size={16} />
                    </button>
                  </>
                )}
              </div>
              {CARD_IMAGES.length > 1 && (
                <div className="flex justify-center gap-1.5 py-3">
                  {CARD_IMAGES.map((img, i) => (
                    <button
                      key={img.src}
                      onClick={() => setSlide(i)}
                      aria-label={`Фото ${i + 1}`}
                      className={`w-2 h-2 rounded-full transition-colors ${
                        i === slide ? 'bg-[hsl(var(--foreground))]' : 'bg-[hsl(var(--border))] hover:bg-[hsl(var(--foreground))]/40'
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Контент и опции справа */}
            <div className="flex-1 p-5 lg:p-6 flex flex-col">
              <h3 className="font-heading font-semibold text-lg lg:text-xl leading-snug mb-2">{card.name}</h3>

              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-4">
                <span className="font-heading font-bold text-3xl text-[hsl(var(--foreground))]">{formatPrice(price)}</span>
                <span className="text-xs text-[hsl(var(--muted-foreground))]">за 1 м² · любой цвет по RAL</span>
              </div>

              {/* Панель опций */}
              <div className="rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--muted))]/50 p-4">
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-2">
                      Толщина металла, мм
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {card.thicknesses.map((t) => (
                        <button
                          key={t}
                          onClick={() => setThickness(t)}
                          className={`px-3 py-1 rounded-full text-sm transition-colors ${
                            thickness === t
                              ? 'bg-[hsl(var(--tr-accent))] font-semibold border border-transparent'
                              : 'bg-white border border-[hsl(var(--border))] hover:border-[hsl(var(--foreground))]/40'
                          }`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs uppercase tracking-wider text-[hsl(var(--muted-foreground))] mb-2">
                      {card.sizeLabel}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {card.sizes.map((s) => (
                        <button
                          key={s}
                          onClick={() => setSize(s)}
                          className={`px-3 py-1 rounded-full text-sm transition-colors ${
                            size === s
                              ? 'bg-[hsl(var(--tr-accent))] font-semibold border border-transparent'
                              : 'bg-white border border-[hsl(var(--border))] hover:border-[hsl(var(--foreground))]/40'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Details (expandable) */}
              {detailsOpen && (
                <div className="text-sm text-[hsl(var(--muted-foreground))] border-t border-[hsl(var(--border))] mt-4 pt-3">
                  Материал — оцинкованная сталь, толщина {thickness} мм, стандартная длина {size}.
                  Порошковая окраска в любой цвет по каталогу RAL. Срок изготовления — от 5 рабочих дней.
                </div>
              )}

              {/* Кнопки */}
              <div className="mt-4 flex flex-wrap gap-2">
                <button
                  onClick={() => setDetailsOpen(!detailsOpen)}
                  className="bg-white border border-[hsl(var(--border))] text-[hsl(var(--foreground))] px-5 py-2.5 text-sm font-medium tracking-wide rounded hover:bg-[hsl(var(--muted))] transition-colors"
                >
                  ПОДРОБНЕЕ
                </button>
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

        <div className="mt-12 p-6 bg-[hsl(var(--muted))]/60 border border-[hsl(var(--border))] rounded-lg text-center">
          <h3 className="font-heading font-semibold text-xl mb-2">Не нашли нужный элемент?</h3>
          <p className="text-[hsl(var(--muted-foreground))] mb-4">
            Пришлите чертёж или эскиз — изготовим любой доборный элемент по вашим размерам
          </p>
          <button
            onClick={() => setModalOpen(true)}
            className="bg-white border border-[hsl(var(--foreground))]/40 text-[hsl(var(--foreground))] px-6 py-2.5 font-semibold rounded hover:border-[hsl(var(--foreground))] transition-colors"
          >
            Связаться
          </button>
        </div>
      </div>

      {lightbox !== null && (
        <Lightbox
          images={CARD_IMAGES}
          index={lightbox}
          onClose={() => setLightbox(null)}
          onIndexChange={setLightbox}
        />
      )}

      <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}