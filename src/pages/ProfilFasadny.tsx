import { useState } from 'react';
import ContactModal from '../components/ContactModal';
import Recommendations from '../components/Recommendations';

// Карточки профиля (фото добавим позже — сейчас заглушки)
const CARDS = [
  {
    name: 'Профиль П-образный',
    size: '20-20-55-20-20 мм',
    length: '2500 мм',
    thickness: '1 мм',
    price: '400 р./шт',
    image: '',
  },
  {
    name: 'Профиль Г-образный',
    size: '40-40 мм',
    length: '2500 мм',
    thickness: '1 мм',
    price: '350 р./шт',
    image: '',
  },
  {
    name: 'Профиль Г-образный',
    size: '50-70 мм',
    length: '2500 мм',
    thickness: '1 мм',
    price: '400 р./шт',
    image: '',
  },
];

export default function ProfilFasadny() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <div className="bg-[hsl(var(--muted))] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading font-bold text-3xl lg:text-5xl mb-4">Профиль фасадный</h1>
          <p className="text-[hsl(var(--muted-foreground))] max-w-3xl text-lg leading-relaxed">
            Профиль фасадный — несущий элемент вентилируемого фасада. Используется для монтажа фасадных
            кассет, панелей и облицовки: образует ровный каркас, обеспечивает вентиляционный зазор и
            надёжное крепление облицовки к стене. Изготавливаем профиль из оцинкованной стали толщиной
            1 мм, стандартная длина 2500 мм. Порошковая окраска в любой цвет по каталогу RAL.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="max-w-5xl mx-auto space-y-6">
          {CARDS.map((card) => (
            <div
              key={card.name + card.size}
              className="bg-white border border-[hsl(var(--border))] rounded-lg overflow-hidden flex flex-col md:flex-row"
            >
              {/* Фото слева (заглушка, пока фото нет) */}
              <div className="md:w-2/5 lg:w-1/3 shrink-0 bg-[hsl(var(--muted))]">
                {card.image ? (
                  <img
                    src={card.image}
                    alt={card.name}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover aspect-square md:aspect-auto"
                  />
                ) : (
                  <div className="w-full aspect-square md:h-full flex items-center justify-center text-sm text-[hsl(var(--muted-foreground))]">
                    Фото скоро появится
                  </div>
                )}
              </div>

              {/* Контент справа */}
              <div className="flex-1 p-5 lg:p-6 flex flex-col">
                <h3 className="font-heading font-semibold text-lg lg:text-xl leading-snug mb-2">
                  {card.name} {card.size}
                </h3>

                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-4">
                  <span className="font-heading font-bold text-3xl text-[hsl(var(--foreground))]">{card.price}</span>
                </div>

                {/* Характеристики */}
                <div className="rounded-md border border-[hsl(var(--border))] bg-[hsl(var(--muted))]/50 p-4">
                  <div className="grid sm:grid-cols-2 gap-x-4 gap-y-2 text-sm">
                    <div>
                      <span className="text-[hsl(var(--muted-foreground))]">Сечение: </span>
                      <span className="font-medium">{card.size}</span>
                    </div>
                    <div>
                      <span className="text-[hsl(var(--muted-foreground))]">Длина: </span>
                      <span className="font-medium">{card.length}</span>
                    </div>
                    <div>
                      <span className="text-[hsl(var(--muted-foreground))]">Толщина металла: </span>
                      <span className="font-medium">{card.thickness}</span>
                    </div>
                    <div>
                      <span className="text-[hsl(var(--muted-foreground))]">Цвет: </span>
                      <span className="font-medium">любой по RAL</span>
                    </div>
                  </div>
                </div>

                {/* Кнопки */}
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
          ))}
        </div>
      </div>

      <ContactModal open={modalOpen} onClose={() => setModalOpen(false)} />
      <Recommendations exclude="/profil-fasadny" />
    </>
  );
}