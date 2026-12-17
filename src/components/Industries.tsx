import { Armchair, Car, Factory, GraduationCap, HardHat, PartyPopper, Stethoscope, Store, Tractor, Zap } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { industries } from '../data/content'
import { Dash, Reveal, Title } from './ui'

const icons: LucideIcon[] = [Factory, Zap, Armchair, Tractor, Car, HardHat, Store, GraduationCap, Stethoscope, PartyPopper]

export default function Industries() {
  return (
    <section id="industries" aria-labelledby="industries-title" className="py-24 lg:py-32">
      <div className="wrap">
        <Reveal className="pb-12 lg:pb-16">
          <p className="eyebrow mb-5 flex items-center gap-3"><Dash className="h-0.5 w-5" />Industries we serve</p>
          <div id="industries-title"><Title className="max-w-4xl text-[clamp(2.4rem,6vw,5rem)]">Built for different industries.</Title></div>
        </Reveal>
        <Reveal>
          <ul className="grid border-t border-charcoal md:grid-cols-2 md:gap-x-16">
            {industries.map((name, i) => {
              const Icon = icons[i]
              return (
                <li key={name} className="group flex items-center gap-4 border-b border-charcoal/20 py-5 transition-colors duration-200 ease-studio hover:border-charcoal sm:py-6">
                  <span className="tnum w-7 font-display text-sm font-medium text-muted">{String(i + 1).padStart(2, '0')}</span>
                  <span className="flex-1 font-display text-[clamp(1.6rem,3vw,2.4rem)] font-medium leading-none tracking-tight">{name}</span>
                  <Icon aria-hidden size={26} strokeWidth={1.5} className="text-muted transition-colors duration-200 ease-studio group-hover:text-orange-ink" />
                </li>
              )
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  )
}
