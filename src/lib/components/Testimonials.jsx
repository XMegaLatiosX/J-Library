import Avatar from './Avatar'
import Rating from './Rating'
import Carousel from './Carousel'

/**
 * Depoimentos em carrossel. items: [{name, role, text, rating, photo}]
 */
export default function Testimonials({ items }) {
  return (
    <Carousel itemClass="w-[88%] sm:w-[48%] lg:w-[32%]">
      {items.map((t, i) => (
        <figure key={i} className="flex h-full flex-col justify-between rounded-2xl border border-line bg-surface p-6">
          <div>
            <Rating value={t.rating ?? 5} />
            <blockquote className="mt-3 text-ink-2">“{t.text}”</blockquote>
          </div>
          <figcaption className="mt-5 flex items-center gap-3">
            <Avatar src={t.photo} name={t.name} />
            <div><p className="font-semibold">{t.name}</p>{t.role && <p className="text-sm text-mute">{t.role}</p>}</div>
          </figcaption>
        </figure>
      ))}
    </Carousel>
  )
}
