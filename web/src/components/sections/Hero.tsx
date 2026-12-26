import { ArrowDown, Github } from 'lucide-react'
import { profile } from '../../data/profile'
import { Button } from '../ui/Button'

export function Hero() {
  return (
    <section id="hero" className="grid items-center gap-12 pt-32 pb-16 lg:grid-cols-[1.4fr_1fr] lg:pt-40 lg:pb-24">
      <div>
        <p className="text-label-caps text-secondary">Xin chào, mình là</p>
        <h1 className="font-display mt-4 text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight">{profile.name}</h1>
        <p className="mt-5 text-xl sm:text-2xl font-semibold text-primary-container">{profile.role}</p>
        <p className="mt-5 max-w-[36rem] text-on-surface-variant leading-relaxed text-lg">
          Mình đã tốt nghiệp ngành {profile.major} tại {profile.university}.
          Mình xây dựng API với Java, Spring Boot và PHP, thiết kế cơ sở dữ liệu MySQL và phát triển giao diện web với React và CSS.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="#projects">Xem dự án <ArrowDown size={17} /></Button>
          <Button href={profile.github} variant="ghost"><Github size={18} /> GitHub</Button>
        </div>
      </div>
      <div aria-hidden="true" className="hidden lg:grid place-items-center relative aspect-[4/3] rounded-3xl border border-primary-container/20 bg-gradient-to-br from-primary-container/10 to-secondary/5">
        <div className="absolute w-3/5 aspect-square rounded-full border border-primary-container/20 ring-30 ring-primary-container/5" />
        <span className="font-mono text-7xl tracking-tighter font-bold"><span className="text-primary-container">&lt;</span>NHP<span className="text-secondary">/&gt;</span></span>
      </div>
    </section>
  )
}
