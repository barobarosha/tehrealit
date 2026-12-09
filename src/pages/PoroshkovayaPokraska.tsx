import { useState } from 'react';
import { Check, Flame } from 'lucide-react';
import { siteData } from '../data/content';
import Recommendations from '../components/Recommendations';
import Lightbox from '../components/Lightbox';

const PALITRA = import.meta.env.BASE_URL + 'images/fasadnye/palitra.jpg';

// Фото порошковой покраски (6 штук)
const POROSHOK_IMAGES = Array.from({ length: 6 }, (_, i) => ({
  src: import.meta.env.BASE_URL + `images/pokraska/Poroshok_${i + 1}.JPG`,
  alt: `Порошковая покраска — фото ${i + 1}`,
}));

export default function PoroshkovayaPokraska() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  return (
    <>
      <div className="bg-[hsl(var(--muted))] py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-heading font-bold text-3xl lg:text-5xl mb-4">{siteData.poroshkovayaPokraska.title}</h1>
          <p className="text-[hsl(var(--muted-foreground))] max-w-3xl text-lg leading-relaxed whitespace-pre-line">
            {siteData.poroshkovayaPokraska.intro}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16 space-y-16">
        {/* Наши работы */}
        <section>
          <h2 className="font-heading font-bold text-2xl mb-6">Наши работы</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {POROSHOK_IMAGES.map((img, i) => (
              <button
                key={img.src}
                onClick={() => setLightbox(i)}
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

        {/* Разновидности порошковых красок */}
        <section className="max-w-4xl mx-auto space-y-6 text-[15px] leading-relaxed">
          <h2 className="font-heading font-bold text-2xl lg:text-3xl">Разновидности порошковых красок</h2>

          <p>
            Порошковые материалы являются наиболее значительным открытием XX века в лакокрасочной
            технологии. Они были разработаны не только для того, чтобы обеспечить надежную защиту и
            придать красивый вид изделиям, но и чтобы решать экологическую проблему в области покрытий.
            Этому способствует практически полное отсутствие органических растворителей и других летучих
            компонентов в их составе. По этой причине область применения порошковых лакокрасочных
            материалов все больше расширяется. Известно несколько видов порошковых красок, применяемых в
            производстве:
          </p>
          <p>Полиэфирные, эпоксидные, эпоксидно-полиэфирные (гибридные), полиуретановые.</p>

          <p>
            <span className="font-semibold">Полиэфирные краски</span> изготавливают на основе
            карбоксилсодержащих полиэфиров. Особенность этих красок — способность хорошо укрывать, не
            стекая; с их помощью легко получать текстурированные (типа апельсиновой корки) покрытия.
            Покрытие имеет хорошие механические свойства, устойчивость к внешним атмосферным явлениям,
            прежде всего к ультрафиолетовым излучениям, поэтому данный тип краски используется в
            строительстве для защиты фасадов, защиты алюминиевых профилей, трансформаторов, металлических
            ограждений и прочее.
          </p>

          <p>
            <span className="font-semibold">Эпоксидные краски</span> — это первый вид термореактивных
            порошковых материалов, освоенных в промышленности, имеющий широкое применение до сих пор.
            Несмотря на то, что эпоксидные краски могут образовывать покрытия с хорошими декоративными
            свойствами, они используются, прежде всего, для получения функциональных покрытий. Главный
            недостаток эпоксидных покрытий — низкая устойчивость к атмосферным воздействиям
            (ультрафиолетовые лучи). Эпоксидные краски широко используются в целях противокоррозионной
            защиты.
          </p>
          <p>
            Область применения этого типа красок разнообразна: сушильные барабаны, садовый инвентарь,
            стеллажи, игрушки и прочее.
          </p>

          <p>
            <span className="font-semibold">Эпоксидно-полиэфирные (гибридные) краски</span> — эти краски
            более устойчивы, чем эпоксидные, к пожелтению, вызванному перегреву в момент отверждения
            покрытий. В меньшей степени проявляются меление и изменение цвета покрытий при эксплуатации в
            атмосферных условиях. Тем не менее гибридные покрытия, как и эпоксидные, не рекомендуется
            применять в условиях воздействия солнечного света. Механические свойства (гибкость,
            твердость, ударопрочность) покрытий в основном такие же, как у эпоксидных, а стойкость к
            воздействию химикатов несколько ниже.
          </p>
          <p>Эпоксидно-полиэфирные краски имеют те же сферы применения, что и эпоксидные.</p>

          <p>
            <span className="font-semibold">Полиуретановые краски</span> сочетают в себе комплекс ценных
            свойств: твердость с высокой устойчивостью к сколам, устойчивость к погодным условиям и
            химическая стойкость. Эти краски применяются только там, где требуется специальная прочность,
            гибкость и стойкость к атмосферным воздействиям: спортивные площадки, кондиционеры,
            электрооборудование, детали автомобилей.
          </p>
        </section>

        {/* Базовая палитра */}
        <section className="max-w-4xl mx-auto">
          <h2 className="font-heading font-bold text-2xl lg:text-3xl mb-6 text-center">Базовая палитра:</h2>
          <img
            src={PALITRA}
            alt="Базовая палитра RAL"
            loading="lazy"
            decoding="async"
            className="w-full rounded-lg border border-[hsl(var(--border))]"
          />
        </section>

        {/* Технологический процесс */}
        <section>
          <h2 className="font-heading font-bold text-2xl mb-8">Технологический процесс</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {siteData.poroshkovayaPokraska.process.map((p) => (
              <div key={p.step} className="bg-white border border-[hsl(var(--border))] rounded-lg p-6 text-center">
                <div className="w-12 h-12 bg-[hsl(var(--tr-accent))] text-[hsl(var(--foreground))] rounded-full flex items-center justify-center font-heading font-bold text-xl mx-auto mb-4">
                  {p.step}
                </div>
                <h3 className="font-heading font-semibold text-lg mb-2">{p.title}</h3>
                <p className="text-sm text-[hsl(var(--muted-foreground))]">{p.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Преимущества */}
        <section>
          <h2 className="font-heading font-bold text-2xl mb-6">Преимущества порошковой покраски</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {siteData.poroshkovayaPokraska.advantages.map((a) => (
              <div key={a} className="flex items-start gap-3 bg-white border border-[hsl(var(--border))] rounded-lg p-4">
                <Check size={20} className="text-[hsl(var(--foreground))] mt-0.5 shrink-0" />
                <span className="text-sm">{a}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Покрасочная камера */}
        <section className="bg-white border border-[hsl(var(--border))] rounded-lg p-6 lg:p-8">
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-[hsl(var(--muted))] rounded-lg flex items-center justify-center shrink-0">
              <Flame size={24} className="text-[hsl(var(--foreground))]" />
            </div>
            <div>
              <h3 className="font-heading font-semibold text-xl mb-2">Покрасочная камера</h3>
              <p className="text-[hsl(var(--muted-foreground))]">
                Наша покрасочная камера длиной 4000 мм позволяет окрашивать изделия практически
                любых габаритов — от мелких элементов до крупногабаритных фасадных панелей,
                строительных конструкций и металлоизделий без разборки.
              </p>
            </div>
          </div>
        </section>
      </div>

      {lightbox !== null && (
        <Lightbox
          images={POROSHOK_IMAGES}
          index={lightbox}
          onClose={() => setLightbox(null)}
          onIndexChange={setLightbox}
        />
      )}

      <Recommendations exclude="/poroshkovaya-pokraska" />
    </>
  );
}