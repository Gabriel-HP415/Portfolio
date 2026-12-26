import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Github } from 'lucide-react'
import { useRef, useState } from 'react'
import { projects, type Project } from '../../data/projects'
import { ProjectModal } from '../features/ProjectModal'

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const [active, setActive] = useState(0)
  const track = useRef<HTMLDivElement>(null)
  const items = [...projects.filter(p => p.featured), ...projects.filter(p => !p.featured)]

  function goTo(index: number) {
    const element = track.current
    if (!element) return
    const next = Math.max(0, Math.min(items.length - 1, index))
    const card = element.children[next] as HTMLElement | undefined
    if (!card) return
    element.scrollTo({
      left: card.offsetLeft - (element.children[0] as HTMLElement).offsetLeft,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
    })
  }

  function updateActive() {
    const el = track.current
    if (!el) return
    const cards = Array.from(el.children) as HTMLElement[]
    const first = cards[0]?.offsetLeft ?? 0
    if (el.scrollLeft >= el.scrollWidth - el.clientWidth - 3) {
      setActive(cards.length - 1)
      return
    }
    const nearest = cards.reduce((best, card, i) =>
      Math.abs(card.offsetLeft - first - el.scrollLeft) < Math.abs(cards[best].offsetLeft - first - el.scrollLeft) ? i : best, 0)
    setActive(nearest)
  }

  return (
    <section id="projects" className="section-padding work-section">
      <div className="section-heading">
        <div>
          <p className="text-label-caps text-secondary">01 / SELECTED WORK</p>
          <h2>Những gì mình đã xây dựng<span>.</span></h2>
          <p>Khám phá từng dự án, từ bài toán thực tế đến giải pháp kỹ thuật.</p>
        </div>
        <div className="project-controls">
          <span className="font-mono text-xs text-on-surface-variant" aria-live="polite">{String(active + 1).padStart(2,'0')} / {String(items.length).padStart(2,'0')}</span>
          <button type="button" onClick={() => goTo(active - 1)} disabled={active === 0} aria-controls="project-track" aria-label="Dự án trước"><ArrowLeft size={20}/></button>
          <button type="button" onClick={() => goTo(active + 1)} disabled={active === items.length - 1} aria-controls="project-track" aria-label="Dự án tiếp theo"><ArrowRight size={20}/></button>
        </div>
      </div>

      <div ref={track} id="project-track" className="project-track" tabIndex={0} role="region" aria-label="Danh sách dự án cuộn ngang"
        onScroll={updateActive}
        onKeyDown={e => {
          if (e.target !== e.currentTarget) return
          if (e.key === 'ArrowRight') { e.preventDefault(); goTo(active + 1) }
          if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(active - 1) }
          if (e.key === 'Home') { e.preventDefault(); goTo(0) }
          if (e.key === 'End') { e.preventDefault(); goTo(items.length - 1) }
        }}>
        {items.map((project, i) => (
          <article className="project-card" key={project.id} data-guide-project={project.id}>
            <div className="project-art">
              <img src={project.thumbnail} alt="" loading="eager" onError={e => {
                if (e.currentTarget.getAttribute('src') !== project.thumbnailFallback) e.currentTarget.src = project.thumbnailFallback
              }} />
              <span className="project-index">{String(i + 1).padStart(2,'0')} / {project.inProgress ? 'ĐANG PHÁT TRIỂN' : project.id === 'maintix' ? 'DỰ ÁN THỰC TẬP' : 'PROJECT'}</span>
              <button type="button" className="project-icon" onClick={() => setSelected(project)} aria-label={'Xem chi tiết ' + project.title}><ArrowUpRight size={22}/></button>
            </div>
            <div className="project-body">
              <h3>{project.title}</h3>
              <p>{project.impact}</p>
              {project.id === 'maintix' && <div className="project-metrics"><span><b>14</b> trang giao diện</span><span><b>41</b> REST API</span></div>}
              <div className="project-tags">{project.stack.map(tech => <span key={tech}>{tech}</span>)}</div>
              <div className="project-actions">
                <button type="button" onClick={() => setSelected(project)}>Xem chi tiết <ArrowUpRight size={15}/></button>
                {project.github && <a href={project.github} target="_blank" rel="noreferrer"><Github size={17}/> Mã nguồn</a>}
                {project.demo && <a href={project.demo} target="_blank" rel="noreferrer"><ExternalLink size={16}/>{project.demo.includes('figma.com') ? 'Figma' : 'Demo'}</a>}
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="project-progress"><span style={{width: ((active+1)/items.length*100)+'%'}} /></div>
      <p className="project-hint"><ArrowLeft size={13}/> Vuốt ngang hoặc dùng nút mũi tên để khám phá <ArrowRight size={13}/></p>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}


