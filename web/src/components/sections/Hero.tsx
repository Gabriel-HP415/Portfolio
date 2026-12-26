import { ArrowDownRight, ArrowRight, Download, Github, Code2, Database, Server } from 'lucide-react'
import { useRef } from 'react'
import type { PointerEvent } from 'react'
import { profile } from '../../data/profile'
import { Button } from '../ui/Button'

export function Hero() {
  const portrait = useRef<HTMLDivElement>(null)
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse' || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const target = portrait.current
    const bounds = event.currentTarget.getBoundingClientRect()
    target?.style.setProperty('--tilt-x', ((event.clientY - bounds.top) / bounds.height - .5) * -13 + 'deg')
    target?.style.setProperty('--tilt-y', ((event.clientX - bounds.left) / bounds.width - .5) * 13 + 'deg')
  }
  const resetTilt = () => {
    portrait.current?.style.setProperty('--tilt-x', '0deg')
    portrait.current?.style.setProperty('--tilt-y', '0deg')
  }

  return (
    <section id="hero" className="hero-section">
      <div className="hero-copy">
        <p className="hero-eyebrow"><span className="status-dot" /> OPEN TO WORK <span className="text-on-surface-variant">/ TP. HỒ CHÍ MINH</span></p>
        <p className="mt-8 text-lg text-on-surface-variant">Xin chào, mình là</p>
        <h1 className="hero-title">{profile.name}</h1>
        <p className="hero-role">{profile.role}<span className="text-secondary">.</span></p>
        <p className="hero-description">
          Mình phát triển ứng dụng web từ giao diện đến API và cơ sở dữ liệu, với Java, Spring Boot, React và TypeScript.
          Từng thực tập tại UTH, tham gia phát triển hệ thống quản lý bảo trì thiết bị Maintix (CMMS).
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={profile.cv} download="Nong-Hung-Phi-CV.pdf"><Download size={18} /> Tải CV (PDF)</Button>
          <Button href="#projects" variant="ghost">Xem dự án <ArrowDownRight size={17} /></Button>
          <a href={profile.github} target="_blank" rel="noreferrer" className="hero-github" aria-label="GitHub cá nhân"><Github size={21} /></a>
        </div>
        <div className="hero-stack"><span>STACK // </span> Java <i/> React <i/> PostgreSQL</div>
      </div>
      <div className="hero-visual" onPointerMove={onPointerMove} onPointerLeave={resetTilt}>
        <div className="hero-orbit hero-orbit-one" aria-hidden="true"/>
        <div className="hero-orbit hero-orbit-two" aria-hidden="true"/>
        <div className="portrait-plane" ref={portrait}>
          <span className="portrait-tab">01 / PROFILE</span>
          <img src={profile.photo} alt={profile.name} className="portrait-image" fetchPriority="high" />
          <div className="portrait-data"><span className="status-dot" /> <div><strong>{profile.name}</strong><small>FULL-STACK DEVELOPER</small></div><ArrowRight size={18} /></div>
          <div className="floating-chip chip-top"><Code2 size={17} /> React<span>01</span></div>
          <div className="floating-chip chip-middle"><Server size={17} /> Spring Boot<span>02</span></div>
          <div className="floating-chip chip-bottom"><Database size={17} /> SQL<span>03</span></div>
        </div>
        <div className="hero-coordinate" aria-hidden="true">10.8° N ── 106.6° E</div>
      </div>
      <a href="#projects" className="hero-scroll"><ArrowDownRight size={14} /> KHÁM PHÁ CÔNG VIỆC</a>
    </section>
  )
}

