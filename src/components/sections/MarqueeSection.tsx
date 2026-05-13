import { TECHNOLOGIES } from '@/lib/constants'

export function MarqueeSection() {
  const doubled = [...TECHNOLOGIES, ...TECHNOLOGIES]

  return (
    <section className="py-12 dark:border-y dark:border-dark-border border-y border-gray-100 overflow-hidden">
      <div className="masked-overflow">
        <div
          className="flex gap-12 animate-marquee hover:[animation-play-state:paused] whitespace-nowrap"
          style={{ width: 'max-content' }}
        >
          {doubled.map((tech, i) => (
            <div
              key={i}
              className="flex items-center gap-3 text-text-muted hover:text-primary transition-colors cursor-default"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-primary/40 flex-shrink-0" />
              <span className="font-display font-semibold text-sm tracking-wide uppercase">{tech}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
