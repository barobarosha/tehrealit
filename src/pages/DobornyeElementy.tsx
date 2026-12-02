import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { siteData } from '../data/content';
import ContactModal from '../components/ContactModal';

const formatPrice = (value: number) => `${value.toLocaleString('ru-RU')} р.`;

// Фото доборных элементов для карусели
const CAROUSEL_IMAGES = [
  { src: import.meta.env.BASE_URL + 'images/dobornye/Добор_1.png', alt: 'Отлив из оцинкованной стали' },
  { src: import.meta.env.BASE_URL + 'images/dobornye/Добор_2.png', alt: 'Планка примыкания Z-образная' },
  { src: import.meta.env.BASE_URL + 'images/dobornye/Добор_3.png', alt: 'Планка ендовы' },
  { src: import.meta.env.BASE_URL + 'images/dobornye/Добор_4.png', alt: 'Парапетная крышка' },
  { src: import.meta.env.BASE_URL + 'images/dobornye/Добор_5.png', alt: 'Угол наружный' },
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
  const prevSlide = () => setSlide((s) => (s - 1 + CAROUSEL_IMAGES.length) % CAROUSEL_IMAGES.length);
  const nextSlide = () => setSlide((s) => (s + 1) % CAROUSEL_IMAGES.length);

  // Цена зависит от выбранной толщины металла
  const price = card.prices[thickness] ?? card.prices[card.thicknesses[0]];

  const scrollToContacts = () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };

  return (
    <>
      <div className="bg-[hsl(var(--tr-dark))] text-white py-12 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading font-bold text-3xl lg:text-5xl mb-4">{siteData.dobornyeElementy.title}</h1>
          <p className="text-white/70 max-w-3xl text-lg leading-relaxed whitespace-pre-line">
            {siteData.dobornyeElementy.intro}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        {/* Карточка */}
        <div className="max-w-md mx-auto">
          <div className="bg-white border border-[hsl(var(--border))] rounded-lg p-5 flex flex-col">
            {/* Фото-карусель */}
            <div className="relative bg-[#f5f5f5] aspect-[4/3] mb-3 overflow-hidden">
              <img
                src={CAROUSEL_IMAGES[slide].src}
                alt={CAROUSEL_IMAGES[slide].alt}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-contain"
              />
              <button
                onClick={prevSlide}
                aria-label="Предыдущее фото"
                className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 border border-[hsl(var(--border))] rounded-full flex items-center justify-center hover:border-[hsl(var(--tr-accent))] hover:text-[hsl(var(--tr-accent))] transition-colors shadow-sm"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                onClick={nextSlide}
                aria-label="Следующее фото"
                className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 border border-[hsl(var(--border))] rounded-full flex items-center justify-center hover:border-[hsl(var(--tr-accent))] hover:text-[hsl(var(--tr-accent))] transition-colors shadow-sm"
              >
                <ChevronRight size={16} />
              </button>
            </div>
            <div className="flex justify-center gap-1.5 mb-4">
              {CAROUSEL_IMAGES.map((img, i) => (
                <button
                  key={img.src}
                  onClick={() => setSlide(i)}
                  aria-label={`Фото ${i + 1}`}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    i === slide ? 'bg-[hsl(var(--tr-accent))]' : 'bg-[hsl(var(--border))] hover:bg-[hsl(var(--tr-accent))]/40'
                  }`}
                />
              ))}
            </div>

            {/* Name */}
            <h3 className="font-bold text-base leading-snug mb-2 min-h-[3.5rem]">{card.name}</h3>

            {/* Price — меняется при выборе толщины */}
            <div className="font-heading font-bold text-2xl text-[hsl(var(--tr-accent))] mb-1">
              {formatPrice(price)}
            </div>
            <div className="text-sm text-[hsl(var(--tr-accent))] mb-4">Изготавливаем любого цвета по RAL</div>

            {/* Thickness chips */}
            <div className="mb-3">
              <div className="text-sm mb-2">Толщина металла, мм</div>
              <div className="flex flex-wrap gap-1.5">
                {card.thicknesses.map((t) => (
                  <button
                    key={t}
                    onClick={() => setThickness(t)}
                    className={`px-3 py-1.5 rounded text-sm font-medium transition-colors ${
                      thickness === t
                        ? 'bg-[hsl(var(--tr-accent))] text-[hsl(var(--tr-dark))]'
                        : 'bg-white border border-[hsl(var(--border))] hover:border-[hsl(var(--tr-accent))]'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </div>
            </div>

            {/* Size chips */}
            <div className="mb-5">
              <div className="text-sm mb-2">{card.sizeLabel}</div>
              <div className="flex flex-wrap gap-1.5">
                {card.sizes.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`px-3 py-1.5 rounded text-sm transition-colors ${
                      size === s
                        ? 'bg-[hsl(var(--tr-accent))] text-[hsl(var(--tr-dark))]'
                        : 'bg-white border border-[hsl(var(--border))] hover:border-[hsl(var(--tr-accent))]'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Details (expandable) */}
            {detailsOpen && (
              <div className="text-sm text-[hsl(var(--muted-foreground))] border-t border-[hsl(var(--border))] pt-3 mb-4">
                Материал — оцинкованная сталь, толщина {thickness} мм, стандартная длина {size} мм.
                Порошковая окраска в любой цвет по каталогу RAL. Срок изготовления — от 5 рабочих дней.
              </div>
            )}

            {/* Buttons */}
            <div className="mt-auto flex gap-2">
              <button
                onClick={() => setDetailsOpen(!detailsOpen)}
                className="flex-1 bg-[hsl(var(--tr-accent))] text-[hsl(var(--tr-dark))] py-2.5 text-sm font-semibold tracking-wide hover:bg-[hsl(var(--tr-accent))]/90 transition-colors"
              >
                ПОДРОБНЕЕ
              </button>
              <button
                onClick={scrollToContacts}
                className="flex-1 bg-[#1a1a1a] text-white py-2.5 text-sm font-semibold tracking-wide hover:bg-black transition-colors"
              >
                ЗАКАЗАТЬ
              </button>
            </div>
          </div>
        </div>

        <div className="mt-12 p-6 bg-[hsl(var(--tr-accent))]/5 border border-[hsl(var(--tr-accent))]/20 rounded-lg text-center">
          <h3 className="font-heading font-semibold text-xl mb-2">Не нашли нужный элемент?</h3>
          <p className="text-[hsl(var(--muted-foreground))] mb-4">
            Пришлите чертёж или эскиз — изготовим любой доборный элемент по вашим размерам
          </p>
          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 bg-[hsl(var(--tr-accent))] text-[hsl(var(--tr-dark))] px-6 py-2.5 font-semibold rounded hover:bg-[hsl(var(--tr-accent))]/90 transition-colors"
          >
            Связаться
          </button>
        </div>
      </div>
      <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}