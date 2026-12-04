import { useState } from 'react';
import { Check } from 'lucide-react';
import { siteData } from '../data/content';
import ContactModal from '../components/ContactModal';
import Recommendations from '../components/Recommendations';

type CatalogCard = {
  id: string;
  name: string;
  prices: Record<string, number>;
  image: string;
  thicknesses: string[];
  sizeLabel: string;
  sizes: string[];
};

const formatPrice = (value: number) => `${value.toLocaleString('ru-RU')} р.`;

// Тексты раздела «Комплектация и монтаж»
const KOMPLEKT = [
  'металлопрофиль',
  'откосы',
  'ветровые панели',
  'крепежные костыли',
  'наличники',
  'изделия, с помощью которых скрываются зазоры при монтаже',
  'уголки, используемые для монтажа',
];

const DETALI = [
  'металлические профили',
  'уголки, они выступают как крепитель',
  'ветрозащитная панель',
  'крепежные детали',
  'откосы с наличниками и нащельниками',
];

const METODY = ['скрытый крепеж', 'видимый крепеж'];

// Варианты цен (1.jpg — красная кассета, 2.jpg — зелёная, третье фото скоро)
const PRICE_OPTIONS = [
  {
    price: 'От 499.00 р/м2',
    text: 'Цена только за саму фасадную кассеты, толщ 07мм произведенную в нужный размер',
    note: 'Достаточно для простого монтажа',
    image: import.meta.env.BASE_URL + 'images/fasadnye/1.jpg',
    alt: 'Фасадная кассета красная',
  },
  {
    price: 'От 700.00 р/м2',
    text: 'Цена за кв и базовые крепления к простой поверхности фасада',
    note: 'Подходит большинству проектов',
    image: import.meta.env.BASE_URL + 'images/fasadnye/2.jpg',
    alt: 'Фасадная кассета зеленая',
  },
  {
    price: 'От 2790.00 р/м2',
    text: 'Цена за фасад-комплект с подсистемой, используется на типовых проектах',
    note: '',
    image: null,
    alt: '',
  },
];

function SquareList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-3">
          <span className="mt-0.5 shrink-0 text-[hsl(var(--foreground))]">▪</span>
          <span>{item};</span>
        </li>
      ))}
    </ul>
  );
}

function CassetteCard({ card, onOrder }: { card: CatalogCard; onOrder: () => void }) {
  const [thickness, setThickness] = useState(card.thicknesses[0]);
  const [size, setSize] = useState(card.sizes[0]);
  const [detailsOpen, setDetailsOpen] = useState(false);

  // Цена зависит от выбранной толщины металла
  const price = card.prices[thickness] ?? card.prices[card.thicknesses[0]];

  return (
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
          <span className="text-xs text-[hsl(var(--muted-foreground))]">за 1 штуку · любой цвет по RAL</span>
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
            Материал — оцинкованная сталь, толщина {thickness} мм, размер {size}. Порошковая окраска
            в любой цвет по каталогу RAL. Срок изготовления — от 5 рабочих дней. Действует система
            скидок при объёмах от 100 м².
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
            onClick={onOrder}
            className="bg-white border border-[hsl(var(--foreground))]/40 text-[hsl(var(--foreground))] px-5 py-2.5 text-sm font-semibold tracking-wide rounded hover:border-[hsl(var(--foreground))] transition-colors"
          >
            ЗАКАЗАТЬ
          </button>
        </div>
      </div>
    </div>
  );
}

export default function FasadnyeKassety() {
  const fk = siteData.fasadnyeKassety;
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      {/* Шапка страницы */}
      <div className="bg-[hsl(var(--muted))] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading font-bold text-3xl lg:text-5xl mb-4">{fk.title}</h1>
          <p className="text-[hsl(var(--muted-foreground))] max-w-3xl text-base leading-relaxed whitespace-pre-line">{fk.intro}</p>
        </div>
      </div>

      {/* Каталог */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-center mb-14">{fk.catalogTitle}</h2>

          <div className="space-y-16">
            {fk.catalogSections.map((section) => (
              <section key={section.id} className="max-w-5xl mx-auto">
                <h3 className="font-heading font-bold text-2xl lg:text-3xl text-center uppercase mb-10">
                  {section.title}{' '}
                  <span className="text-[hsl(var(--muted-foreground))]">{section.titleAccent}</span>
                </h3>
                <div className="space-y-6">
                  {section.cards.map((card) => (
                    <CassetteCard key={card.id} card={card} onOrder={() => setModalOpen(true)} />
                  ))}
                </div>
              </section>
            ))}
          </div>

          {/* Комплектация и монтаж */}
          <div className="max-w-3xl mx-auto mt-20 space-y-8 text-[15px] leading-relaxed">
            <p>Продукция реализуется в комплекте с другими составляющими, наличие которых требуется для крепления.</p>
            <p className="font-semibold">В набор входят следующие элементы:</p>
            <SquareList items={KOMPLEKT} />

            <p>
              После окончательного придания требуемой формы, они поступают в цех порошковой покраски.
              Окрашивание осуществляют в любом цвете палитры RAL.
            </p>
            <p className="font-semibold text-center">Базовая палитра:</p>
            <img
              src={import.meta.env.BASE_URL + 'images/fasadnye/palitra.jpg'}
              alt="Базовая палитра RAL"
              loading="lazy"
              decoding="async"
              className="w-full rounded-lg border border-[hsl(var(--border))]"
            />

            <h2 className="font-heading font-bold text-2xl lg:text-3xl pt-6">Способы отделки и этапы работ</h2>
            <p>
              Каждый вентилируемый фасад, сооружение которого происходит при использовании кассет любой
              разновидности, является целостной системой.
            </p>
            <p className="font-semibold">В ее составе присутствуют следующие детали:</p>
            <SquareList items={DETALI} />

            <p className="font-semibold">Установку изделий возможно выполнить двумя методами:</p>
            <SquareList items={METODY} />
          </div>

          {/* Варианты цен */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-16">
            {PRICE_OPTIONS.map((p) => (
              <div key={p.price} className="bg-white border border-[hsl(var(--border))] rounded-lg overflow-hidden flex flex-col">
                {p.image ? (
                  <img src={p.image} alt={p.alt} loading="lazy" decoding="async" className="w-full aspect-[4/3] object-cover" />
                ) : (
                  <div className="w-full aspect-[4/3] bg-[hsl(var(--muted))] flex items-center justify-center text-sm text-[hsl(var(--muted-foreground))]">
                    Фото скоро появится
                  </div>
                )}
                <div className="p-5 flex flex-col flex-1">
                  <div className="font-heading font-bold text-2xl mb-2">{p.price}</div>
                  <p className="text-sm text-[hsl(var(--muted-foreground))] flex-1">{p.text}</p>
                  {p.note && <p className="text-sm font-medium mt-3">{p.note}</p>}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Преимущества */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <h2 className="font-heading font-bold text-2xl mb-8">Преимущества фасадных кассет</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {fk.advantages.map((a) => (
            <div key={a} className="flex items-start gap-3 bg-white border border-[hsl(var(--border))] p-4">
              <Check size={20} className="text-[hsl(var(--foreground))] mt-0.5 shrink-0" />
              <span className="text-sm">{a}</span>
            </div>
          ))}
        </div>
      </div>

      <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <Recommendations exclude="/fasadnye-kassety" />
    </>
  );
}