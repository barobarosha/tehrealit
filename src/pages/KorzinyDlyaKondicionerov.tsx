import { useState } from 'react';
import { Check, Ruler } from 'lucide-react';
import { siteData } from '../data/content';
import ContactModal from '../components/ContactModal';
import Recommendations from '../components/Recommendations';

const formatPrice = (value: number) => `${value.toLocaleString('ru-RU')} р.`;

type CardData = {
  name: string;
  prices: Record<string, number>;
  image: string;
  thicknesses: string[];
  sizeLabel: string;
  sizes: string[];
};

export default function KorzinyDlyaKondicionerov() {
  const card: CardData = siteData.korziny.card;
  const [thickness, setThickness] = useState(card.thicknesses[0]);
  const [size, setSize] = useState(card.sizes[0]);
  const [detailsOpen, setDetailsOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);

  // Цена зависит от выбранной толщины металла
  const price = card.prices[thickness] ?? card.prices[card.thicknesses[0]];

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
            {/* Фото слева */}
            <div className="md:w-2/5 lg:w-1/3 shrink-0 bg-[hsl(var(--muted))]">
              <img
                src={card.image}
                alt={card.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover aspect-square md:aspect-auto"
              />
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
                  Материал — оцинкованная сталь, толщина {thickness} мм, размер {size}. Перфорация обеспечивает
                  вентиляцию наружного блока. Порошковая окраска в любой цвет по каталогу RAL. Срок изготовления —
                  от 5 рабочих дней.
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

      <Recommendations exclude="/korziny-dlya-kondicionerov" />
      <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
    </>
  );
}