import { useState } from 'react';
import { Check, Image as ImageIcon } from 'lucide-react';
import { siteData } from '../data/content';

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

function CassetteCard({ card, onOrder }: { card: CatalogCard; onOrder: () => void }) {
  const [thickness, setThickness] = useState(card.thicknesses[0]);
  const [size, setSize] = useState(card.sizes[0]);
  const [detailsOpen, setDetailsOpen] = useState(false);

  // Цена зависит от выбранной толщины металла
  const price = card.prices[thickness] ?? card.prices[card.thicknesses[0]];

  return (
    <div className="bg-white flex flex-col">
      {/* Image */}
      <div className="bg-[#f5f5f5] aspect-square flex items-center justify-center mb-4">
        <div className="text-center text-[hsl(var(--muted-foreground))]">
          <ImageIcon size={40} className="mx-auto mb-2 opacity-40" />
          <span className="text-xs">[ФОТО: {card.image}]</span>
        </div>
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
                  ? 'bg-[hsl(var(--tr-accent))] text-white'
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
                  ? 'bg-[hsl(var(--tr-accent))] text-white'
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
          Материал — оцинкованная сталь, толщина {thickness} мм, размер {size}. Порошковая окраска
          в любой цвет по каталогу RAL. Срок изготовления — от 5 рабочих дней. Действует система
          скидок при объёмах от 100 м².
        </div>
      )}

      {/* Buttons */}
      <div className="mt-auto flex gap-2">
        <button
          onClick={() => setDetailsOpen(!detailsOpen)}
          className="flex-1 bg-[hsl(var(--tr-accent))] text-white py-2.5 text-sm font-semibold tracking-wide hover:bg-[hsl(var(--tr-accent))]/90 transition-colors"
        >
          ПОДРОБНЕЕ
        </button>
        <button
          onClick={onOrder}
          className="flex-1 bg-[#1a1a1a] text-white py-2.5 text-sm font-semibold tracking-wide hover:bg-black transition-colors"
        >
          ЗАКАЗАТЬ
        </button>
      </div>
    </div>
  );
}

export default function FasadnyeKassety() {
  const fk = siteData.fasadnyeKassety;

  // Кнопка «Заказать» плавно прокручивает к контактам в подвале сайта
  const scrollToContacts = () => {
    window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
  };

  return (
    <>
      {/* Page header */}
      <div className="bg-[hsl(var(--tr-dark))] text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading font-bold text-3xl lg:text-5xl mb-4">{fk.title}</h1>
          <p className="text-white/70 max-w-3xl text-base leading-relaxed whitespace-pre-line">{fk.intro}</p>
        </div>
      </div>

      {/* Catalog */}
      <div className="bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <h2 className="font-heading font-bold text-3xl lg:text-4xl text-center mb-14">{fk.catalogTitle}</h2>

          <div className="space-y-16">
            {fk.catalogSections.map((section) => (
              <section key={section.id}>
                <h3 className="font-heading font-bold text-2xl lg:text-3xl text-center uppercase mb-10">
                  {section.title}{' '}
                  <span className="text-[hsl(var(--tr-accent))]">{section.titleAccent}</span>
                </h3>
                <div
                  className={`grid ${
                    section.gridClass ?? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10'
                  }`}
                >
                  {section.cards.map((card) => (
                    <CassetteCard key={card.id} card={card} onOrder={scrollToContacts} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>

      {/* Advantages */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <h2 className="font-heading font-bold text-2xl mb-8">Преимущества фасадных кассет</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {fk.advantages.map((a) => (
            <div key={a} className="flex items-start gap-3 bg-white border border-[hsl(var(--border))] p-4">
              <Check size={20} className="text-[hsl(var(--tr-accent))] mt-0.5 shrink-0" />
              <span className="text-sm">{a}</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}