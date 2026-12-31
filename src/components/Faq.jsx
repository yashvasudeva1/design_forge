import { faqs } from '../data/site'

const Faq = () => (
  <section className="bg-white py-24 text-black md:py-36">
    <div className="container-wide grid gap-14 lg:grid-cols-12">
      <h2 className="display text-[clamp(2.5rem,4.4vw,4.75rem)] lg:sticky lg:top-32 lg:col-span-4 lg:self-start">
        Before you write to us.
      </h2>
      <div className="lg:col-span-7 lg:col-start-6">
        {faqs.map(({ q, a }) => (
          <div key={q} className="border-t border-black/20 py-8">
            <h3 className="text-xl font-semibold md:text-2xl">{q}</h3>
            <p className="mt-3 max-w-2xl text-lg leading-relaxed text-neutral-700">{a}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
)

export default Faq
