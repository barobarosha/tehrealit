import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

const img = (name: string) => import.meta.env.BASE_URL + 'images/home/' + name;

// Разделы для рекомендаций
const ITEMS = [
  {
    title: 'Фасадные Кассеты',
    text: 'Металлические кассеты открытого типа из оцинкованной стали с порошковой окраской в любой цвет RAL.',
    image: img('kassety.jpg'),
    link: '/fasadnye-kassety',
  },
  {
    title: 'Профиль фасадный',
    text: 'П- и Г-образный профиль из оцинкованной стали для монтажа вентилируемых фасадов. Длина 2500 мм, толщина 1 мм, окраска в любой цвет RAL.',
    image: img('Profil_main.jpeg'),
    link: '/profil-fasadny',
  },
  {
    title: 'Порошковая Покраска',
    text: 'Покрасочная камера 4000 мм — окраска металлоизделий в любом цвете палитры RAL, гарантия до 15 лет.',
    image: img('pokraska.jpg'),
    link: '/poroshkovaya-pokraska',
  },
  {
    title: 'Профнастил',
    text: 'Профилированный лист для кровли, фасадов и заборов. Профили С8, С20, С21, НС35, НС44.',
    image: img('profnastil.jpg'),
    link: '/profnastil',
  },
  {
    title: 'Доборные элементы',
    text: 'Фасонные элементы из оцинкованной стали: отливы, планки, углы и комплектующие для фасадных систем.',
    image: img('dobor.jpg'),
    link: '/dobornye-elementy',
  },
  {
    title: 'Корзины для кондиционеров',
    text: 'Декоративные корзины, скрывающие наружные блоки кондиционеров и защищающие их от осадков.',
    image: img('korziny.jpeg'),
    link: '/korziny-dlya-kondicionerov',
  },
  {
    title: 'Наша Галерея',
    text: 'Выполненные объекты по всей России — от частных домов до торговых и административных центров.',
    image: img('galereya.jpg'),
    link: '/galereya',
  },
  {
    title: 'Наши Контакты',
    text: 'ООО «Техреалит». Время работы: с 9:00 утра до 21:00 вечера. Адрес корреспонденции: 129346, г. Москва, ул. 1-я Напрудная, д. 9, кв. 131.',
    image: img('kontakty.jpg'),
    link: '/kontakty',
  },
];

export default function Recommendations({ exclude }: { exclude: string }) {
  const items = ITEMS.filter((i) => i.link !== exclude);
  const doubled = items.concat(items); // для плавного зацикливания
  const [start, setStart] = useState(0);

  const shown = doubled.slice(start, start + 2);
  const next = () => setStart((s) => (s + 1) % items.length);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
      <div className="flex items-center justify-between mb-8">
        <h2 className="font-heading font-bold text-2xl lg:text-3xl">ВАМ ТАКЖЕ МОЖЕТ ПОНРАВИТЬСЯ</h2>
        <button
          onClick={next}
          aria-label="Следующие рекомендации"
          className="shrink-0 w-12 h-12 border border-[hsl(var(--foreground))]/30 rounded flex items-center justify-center hover:border-[hsl(var(--foreground))] hover:bg-[hsl(var(--muted))] transition-colors"
        >
          <ChevronRight size={22} />
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {shown.map((item) => (
          <Link
            key={item.link}
            to={item.link}
            className="group flex flex-col sm:flex-row bg-white border border-[hsl(var(--border))] rounded-lg overflow-hidden hover:shadow-lg transition-shadow"
          >
            <div className="sm:w-2/5 shrink-0 bg-[hsl(var(--muted))]">
              {item.image ? (
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover aspect-[4/3] sm:aspect-auto"
                />
              ) : (
                <div className="w-full h-full aspect-[4/3] sm:aspect-auto flex items-center justify-center text-sm text-[hsl(var(--muted-foreground))]">
                  Фото скоро появится
                </div>
              )}
            </div>
            <div className="flex-1 p-5 flex flex-col">
              <h3 className="font-heading font-bold text-lg leading-snug mb-3 self-start border-b-2 border-[hsl(var(--foreground))]/60 pb-1.5 group-hover:border-[hsl(var(--foreground))] transition-colors">
                {item.title}
              </h3>
              <p className="text-sm text-[hsl(var(--muted-foreground))] leading-relaxed line-clamp-4">{item.text}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}