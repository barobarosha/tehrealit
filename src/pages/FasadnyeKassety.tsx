import { useState } from 'react';
import { Check, Send, FileText, Image as ImageIcon, ChevronDown } from 'lucide-react';
import { siteData } from '../data/content';

type CatalogCard = {
  id: string;
  name: string;
  price: string;
  image: string;
  thicknesses: string[];
  sizeLabel: string;
  sizes: string[];
};

function CassetteCard({ card, onOrder }: { card: CatalogCard; onOrder: () => void }) {
  const [thickness, setThickness] = useState(card.thicknesses[0]);
  const [size, setSize] = useState(card.sizes[0]);
  const [detailsOpen, setDetailsOpen] = useState(false);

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

      {/* Price */}
      <div className="font-heading font-bold text-2xl text-[hsl(var(--tr-accent))] mb-1">{card.price}</div>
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

  // Calculator state
  const [calc, setCalc] = useState({
    tz: 'no',
    area: '',
    mounting: 'open',
    thickness: '0,5',
    coating: 'Порошковое покрытие',
    install: 'yes',
  });
  const [sent, setSent] = useState(false);

  const scrollToCalc = () => {
    document.getElementById('calc')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    if (window.ym) window.ym(Number(window.YANDEX_METRIKA_ID), 'reachGoal', 'quote_submit');
  };

  const toggleBtn = (active: boolean) =>
    `flex-1 py-3 text-sm font-semibold tracking-wide transition-colors ${
      active ? 'bg-[hsl(var(--tr-accent))] text-white' : 'bg-white text-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))]'
    }`;

  const darkSelect =
    'w-full appearance-none bg-[#1a1a1a] text-white px-4 py-3 pr-10 text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--tr-accent))]/40 cursor-pointer';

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
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-10">
                  {section.cards.map((card) => (
                    <CassetteCard key={card.id} card={card} onOrder={scrollToCalc} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </div>

      {/* Calculator */}
      <div id="calc" className="bg-[#f5f5f5] scroll-mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
          <div className="max-w-3xl mx-auto bg-white p-6 lg:p-10">
            <h2 className="font-heading font-bold text-2xl lg:text-3xl mb-8 flex items-center gap-3">
              <span className="w-10 h-10 bg-[hsl(var(--tr-accent))]/10 rounded flex items-center justify-center shrink-0">
                <Send size={18} className="text-[hsl(var(--tr-accent))]" />
              </span>
              Калькулятор-заявка
            </h2>

            {sent ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Check size={32} className="text-green-600" />
                </div>
                <h3 className="font-heading font-semibold text-xl mb-2">Заявка отправлена</h3>
                <p className="text-[hsl(var(--muted-foreground))]">
                  Мы свяжемся с вами и подготовим точный расчёт в течение рабочего дня
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* TZ toggle */}
                <div>
                  <div className="flex border border-[hsl(var(--border))]">
                    <button type="button" onClick={() => setCalc({ ...calc, tz: 'no' })} className={toggleBtn(calc.tz === 'no')}>
                      НЕТ ТЗ
                    </button>
                    <button type="button" onClick={() => setCalc({ ...calc, tz: 'yes' })} className={toggleBtn(calc.tz === 'yes')}>
                      ЕСТЬ ТЗ
                    </button>
                  </div>
                  {calc.tz === 'yes' && (
                    <label className="mt-3 border-2 border-dashed border-[hsl(var(--border))] p-6 text-center hover:border-[hsl(var(--tr-accent))]/40 transition-colors cursor-pointer flex flex-col items-center gap-2">
                      <FileText size={22} className="text-[hsl(var(--muted-foreground))]" />
                      <span className="text-sm text-[hsl(var(--muted-foreground))]">Загрузите файл или перетащите сюда</span>
                      <input type="file" className="hidden" />
                    </label>
                  )}
                </div>

                {/* Area */}
                <div>
                  <label className="block text-sm mb-2">Площадь фасада, м²</label>
                  <input
                    type="number"
                    min="0"
                    step="0.1"
                    required
                    value={calc.area}
                    onChange={(e) => setCalc({ ...calc, area: e.target.value })}
                    placeholder="Например: 150"
                    className="w-full bg-[#1a1a1a] text-white placeholder-white/40 px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[hsl(var(--tr-accent))]/40"
                  />
                </div>

                {/* Mounting type */}
                <div>
                  <label className="block text-sm mb-2">Тип крепления</label>
                  <div className="relative">
                    <select
                      value={calc.mounting}
                      onChange={(e) => setCalc({ ...calc, mounting: e.target.value })}
                      className={darkSelect}
                    >
                      <option value="open">Открытого типа</option>
                      <option value="closed">Закрытого типа</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 pointer-events-none" />
                  </div>
                </div>

                {/* Thickness */}
                <div>
                  <label className="block text-sm mb-2">Толщина металла</label>
                  <div className="relative">
                    <select
                      value={calc.thickness}
                      onChange={(e) => setCalc({ ...calc, thickness: e.target.value })}
                      className={darkSelect}
                    >
                      <option value="0,5">0,5 мм</option>
                      <option value="0,7">0,7 мм</option>
                      <option value="1,0">1,0 мм</option>
                      <option value="1,2">1,2 мм</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 pointer-events-none" />
                  </div>
                </div>

                {/* Coating */}
                <div>
                  <label className="block text-sm mb-2">Покрытие</label>
                  <div className="relative">
                    <select
                      value={calc.coating}
                      onChange={(e) => setCalc({ ...calc, coating: e.target.value })}
                      className={darkSelect}
                    >
                      <option>Порошковое покрытие</option>
                      <option>Полиэстер (глянец)</option>
                      <option>Матовое покрытие</option>
                      <option>Под заказ по каталогу RAL</option>
                    </select>
                    <ChevronDown size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 pointer-events-none" />
                  </div>
                </div>

                {/* Install toggle */}
                <div>
                  <label className="block text-sm mb-2">Требуется монтаж</label>
                  <div className="flex border border-[hsl(var(--border))]">
                    <button type="button" onClick={() => setCalc({ ...calc, install: 'yes' })} className={toggleBtn(calc.install === 'yes')}>
                      Да
                    </button>
                    <button type="button" onClick={() => setCalc({ ...calc, install: 'no' })} className={toggleBtn(calc.install === 'no')}>
                      Нет
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[hsl(var(--tr-accent))] text-white py-4 text-sm font-semibold tracking-widest hover:bg-[hsl(var(--tr-accent))]/90 transition-colors"
                >
                  ПОЛУЧИТЬ РАСЧЁТ
                </button>
              </form>
            )}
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
