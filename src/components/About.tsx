import { values } from '../data/content'
import { Dash, Reveal, Title } from './ui'

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-24 lg:py-32">
      <div className="wrap">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <p className="eyebrow mb-5 flex items-center gap-3"><Dash className="h-0.5 w-5" />About Offscript Studio</p>
            <div id="about-title"><Title className="text-[clamp(2.4rem,6vw,5rem)]">More than just a digital agency.</Title></div>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-5 lg:pt-14">
            <p className="text-lg leading-relaxed text-charcoal/80">
              We bring technology, creativity and design together to help businesses present themselves professionally. Whether you need a website, an online product catalogue, a recognizable brand identity or promotional creatives, Offscript Studio provides solutions to bring your ideas to life.
            </p>
          </Reveal>
        </div>

        <dl className="mt-16 grid border-t border-charcoal lg:mt-24 lg:grid-cols-3">
          {values.map((v, i) => (
            <Reveal key={v.n} delay={i * 0.06} className={`border-b border-charcoal/15 py-8 lg:border-b-0 lg:py-10 ${i > 0 ? 'lg:border-l lg:border-charcoal/15 lg:pl-8' : ''} ${i < 2 ? 'lg:pr-8' : ''}`}>
              <div className="flex items-baseline gap-4">
                <span className="tnum font-display text-sm font-medium text-orange-ink">{v.n}</span>
                <dt className="display text-4xl lg:text-5xl">{v.title}</dt>
              </div>
              <dd className="mt-4 max-w-xs text-charcoal/75 lg:ml-9">{v.text}</dd>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  )
}
