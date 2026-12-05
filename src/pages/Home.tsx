import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// Путь к картинкам с учётом base сайта (/tehrealit/)
const img = (name: string) => import.meta.env.BASE_URL + 'images/home/' + name;

// Слайды главного слайдера
const SLIDES = [
  {
    image: img('profnastil.jpg'),
    title: 'Профнастил',
    text: 'Профнастил для крыши — экономичное решение с долгим сроком службы',
    link: '/profnastil',
  },
  {
    image: img('kassety.jpg'),
    title: 'Фасадные Кассеты',
    text: 'Изготавливаем кассеты из оцинкованной стали открытого типа любых размеров',
    link: '/fasadnye-kassety',
  },
  {
    image: img('akk.jpg'),
    title: 'Алюминиевые Композитные Кассеты',
    text: 'Лёгкий, ровный и долговечный материал для современных фасадов',
    link: '/alyuminievye-kompozitnye-kassety',
  },
  {
    image: img('pokraska.jpg'),
    title: 'Порошковая Покраска',
    text: 'Покрасочная камера 4000 мм — окраска в любой цвет по каталогу RAL',
    link: '/poroshkovaya-pokraska',
  },
  {
    image: img('korziny.jpeg'),
    title: 'Корзины для кондиционеров',
    text: 'Скрываем наружные блоки кондиционеров красиво и безопасно',
    link: '/korziny-dlya-kondicionerov',
  },
];

// Карточки разделов (как на старом сайте)
const CARDS = [
  { title: 'Наши Контакты', image: img('kontakty.jpg'), link: '/kontakty' },
  { title: 'Наша Галерея', image: img('galereya.jpg'), link: '/galereya' },
  { title: 'Профнастил', image: img('profnastil.jpg'), link: '/profnastil' },
  { title: 'Доборные элементы', image: img('dobor.jpg'), link: '/dobornye-elementy' },
  { title: 'Фасадные Кассеты', image: img('kassety.jpg'), link: '/fasadnye-kassety' },
  { title: 'Корзины для кондиционеров', image: img('korziny.jpeg'), link: '/korziny-dlya-kondicionerov' },
  { title: 'Алюминиевые Композитные Панели', image: img('akk.jpg'), link: '/alyuminievye-kompozitnye-kassety' },
  { title: 'Порошковая Покраска', image: img('pokraska.jpg'), link: '/poroshkovaya-pokraska' },
];

// Фото монтажных работ
const MONTAZH_IMAGES = Array.from({ length: 13 }, (_, i) => ({
  src: import.meta.env.BASE_URL + `images/montazh/montaj_${i + 1}.JPG`,
  alt: `Монтаж фасада — фото ${i + 1}`,
}));

export default function Home() {
  const [slide, setSlide] = useState(0);

  // Автопрокрутка слайдера: смена каждые 6 секунд (таймер сбрасывается при ручном переключении)
  useEffect(() => {
    const t = setTimeout(() => setSlide((slide + 1) % SLIDES.length), 6000);
    return () => clearTimeout(t);
  }, [slide]);

  const prevSlide = () => setSlide((slide - 1 + SLIDES.length) % SLIDES.length);
  const nextSlide = () => setSlide((slide + 1) % SLIDES.length);

  return (
    <>
      {/* Главный слайдер */}
      <section className="relative w-full h-[440px] md:h-[540px] overflow-hidden bg-white">
        {SLIDES.map((s, i) => (
          <div
            key={s.link}
            className={`absolute inset-0 transition-opacity duration-700 ${
              i === slide ? 'opacity-100' : 'opacity-0 pointer-events-none'
            }`}
          >
            <img src={s.image} alt={s.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/30" />
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
              <h1 className="font-heading font-bold text-4xl md:text-5xl lg:text-6xl text-white mb-4 drop-shadow-lg">
                {s.title}
              </h1>
              <p className="text-white/95 text-lg md:text-xl max-w-2xl mb-8 drop-shadow">{s.text}</p>
              <Link
                to={s.link}
                className="inline-flex items-center bg-white text-[hsl(var(--foreground))] px-8 py-3.5 hover:bg-[hsl(var(--muted))] font-heading font-semibold tracking-wide text-lg rounded hover:opacity-90 transition-opacity"
              >
                ПОСМОТРЕТЬ »
              </Link>
            </div>
          </div>
        ))}

        <button
          onClick={prevSlide}
          aria-label="Предыдущий слайд"
          className="absolute left-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/70 hover:bg-white text-gray-700 flex items-center justify-center rounded-sm transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={nextSlide}
          aria-label="Следующий слайд"
          className="absolute right-4 top-1/2 -translate-y-1/2 w-11 h-11 bg-white/70 hover:bg-white text-gray-700 flex items-center justify-center rounded-sm transition-colors"
        >
          <ChevronRight size={24} />
        </button>

        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
          {SLIDES.map((s, i) => (
            <button
              key={s.link}
              onClick={() => setSlide(i)}
              aria-label={`Слайд ${i + 1}`}
              className={`h-2.5 rounded-full transition-all ${
                i === slide ? 'w-7 bg-white' : 'w-2.5 bg-white/50 hover:bg-white/80'
              }`}
            />
          ))}
        </div>
      </section>

      {/* Карточки разделов */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {CARDS.map((c) => (
            <Link
              key={c.link}
              to={c.link}
              className="group bg-white border border-[hsl(var(--border))] overflow-hidden hover:shadow-lg transition-shadow"
            >
              <div className="h-44 md:h-56 overflow-hidden">
                <img
                  src={c.image}
                  alt={c.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="py-4 px-3 text-center">
                <h3 className="font-heading font-semibold text-base md:text-lg leading-snug group-hover:text-[hsl(var(--tr-accent))] group-hover:underline underline-offset-4 transition-colors">
                  {c.title}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Монтажные работы */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 lg:pb-16">
        <h2 className="font-heading font-bold text-2xl lg:text-3xl mb-4">Монтажные работы</h2>
        <div className="max-w-3xl space-y-4 text-[15px] leading-relaxed mb-8">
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
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {MONTAZH_IMAGES.map((img) => (
            <div key={img.src} className="overflow-hidden rounded-lg border border-[hsl(var(--border))] bg-[hsl(var(--muted))]">
              <img
                src={img.src}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="w-full aspect-[4/3] object-cover hover:scale-105 transition-transform duration-500"
              />
            </div>
          ))}
        </div>
      </section>
    </>
  );
}