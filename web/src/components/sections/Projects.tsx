import { ArrowLeft, ArrowRight, ArrowUpRight, ExternalLink, Github, Repeat2 } from 'lucide-react'
import { useCallback, useLayoutEffect, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react'
import { projects, type Project } from '../../data/projects'
import { ProjectModal } from '../features/ProjectModal'

const items = [...projects.filter(p => p.featured), ...projects.filter(p => !p.featured)]
const count = items.length
const copies = Array.from({ length: 3 }, () => items).flat()
const wrap = (n: number) => ((n % count) + count) % count
const number = (n: number) => String(n).padStart(2, '0')
const reducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

export function Projects() {
  const [selected, setSelected] = useState<Project | null>(null)
  const [position, setPosition] = useState(count)
  const [dragging, setDragging] = useState(false)
  const track = useRef<HTMLDivElement>(null)
  const current = useRef(count)
  const destination = useRef<number | null>(null)
  const settleTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const drag = useRef<{ id: number; x: number; left: number; moved: boolean } | null>(null)
  const suppressClick = useRef(false)
  const active = wrap(position)

  function centerOffset(el: HTMLDivElement, index: number) {
    const card = el.children[index] as HTMLElement
    return card.offsetLeft + card.offsetWidth / 2 - el.clientWidth / 2
  }

  function nearest(el: HTMLDivElement) {
    const step = (el.children[1] as HTMLElement).offsetLeft - (el.children[0] as HTMLElement).offsetLeft
    return Math.max(0, Math.min(copies.length - 1, Math.round((el.scrollLeft - centerOffset(el, 0)) / step)))
  }

  const selectPhysical = useCallback((index: number) => {
    current.current = index
    setPosition(index)
  }, [])

  const jump = useCallback((el: HTMLDivElement, index: number) => {
    el.scrollTo({ left: centerOffset(el, index), behavior: 'instant' })
    selectPhysical(index)
  }, [selectPhysical])

  function settle() {
    const el = track.current
    if (!el || drag.current?.moved) return
    const index = nearest(el)
    const middle = count + wrap(index)
    destination.current = null
    if (middle !== index) jump(el, middle)
    else selectPhysical(index)
  }

  function handleScroll() {
    const el = track.current
    if (!el) return
    selectPhysical(nearest(el))
    clearTimeout(settleTimer.current)
    if (!drag.current?.moved) settleTimer.current = setTimeout(settle, 160)
  }

  function moveTo(index: number) {
    const el = track.current
    if (!el) return
    clearTimeout(settleTimer.current)
    let next = index
    if (next < 1 || next >= copies.length - 1) {
      jump(el, count + wrap(current.current))
      next = count + wrap(index)
    }
    destination.current = next
    el.scrollTo({ left: centerOffset(el, next), behavior: reducedMotion() ? 'instant' : 'smooth' })
    if (reducedMotion()) settle()
    else settleTimer.current = setTimeout(settle, 200)
  }

  function step(direction: number) {
    moveTo((destination.current ?? current.current) + direction)
  }

  function choose(index: number) {
    const from = destination.current ?? current.current
    const candidate = [index, count + index, 2 * count + index]
      .reduce((best, value) => Math.abs(value - from) < Math.abs(best - from) ? value : best)
    moveTo(candidate)
  }

  useLayoutEffect(() => {
    const el = track.current
    if (!el) return
    jump(el, count)
    const observer = new ResizeObserver(() => {
      if (el.clientWidth > 0 && !drag.current?.moved) {
        destination.current = null
        jump(el, count + wrap(current.current))
      }
    })
    observer.observe(el)
    return () => {
      observer.disconnect()
      clearTimeout(settleTimer.current)
    }
  }, [jump])

  function startDrag(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.pointerType !== 'mouse' || e.button !== 0 || (e.target as HTMLElement).closest('button,a')) return
    const el = track.current
    if (!el) return
    clearTimeout(settleTimer.current)
    destination.current = null
    drag.current = { id: e.pointerId, x: e.clientX, left: el.scrollLeft, moved: false }
    suppressClick.current = false
  }

  function moveDrag(e: ReactPointerEvent<HTMLDivElement>) {
    const el = track.current
    const state = drag.current
    if (!el || !state || state.id !== e.pointerId) return
    const delta = e.clientX - state.x
    if (!state.moved && Math.abs(delta) < 7) return
    if (!state.moved) {
      state.moved = true
      el.setPointerCapture(e.pointerId)
      el.style.scrollSnapType = 'none'
      setDragging(true)
    }
    e.preventDefault()
    let next = state.left - delta
    const span = centerOffset(el, count) - centerOffset(el, 0)
    const low = centerOffset(el, 1)
    const high = centerOffset(el, copies.length - 2)
    if (next < low) { next += span; state.left += span }
    if (next > high) { next -= span; state.left -= span }
    el.scrollLeft = next
    selectPhysical(nearest(el))
  }

  function endDrag(e: ReactPointerEvent<HTMLDivElement>) {
    const el = track.current
    const state = drag.current
    if (!el || !state || state.id !== e.pointerId) return
    drag.current = null
    if (!state.moved) return
    suppressClick.current = true
    const index = nearest(el)
    if (el.hasPointerCapture(e.pointerId)) el.releasePointerCapture(e.pointerId)
    el.style.removeProperty('scroll-snap-type')
    setDragging(false)
    moveTo(index)
    window.setTimeout(() => { suppressClick.current = false }, 0)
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
          <span className="project-loop-label"><Repeat2 size={15}/> LOOP</span>
          <span className="font-mono text-xs text-on-surface-variant" aria-live="polite">{number(active + 1)} / {number(count)}</span>
          <button type="button" onClick={() => step(-1)} aria-controls="project-track" aria-label="Dự án trước"><ArrowLeft size={20}/></button>
          <button type="button" onClick={() => step(1)} aria-controls="project-track" aria-label="Dự án tiếp theo"><ArrowRight size={20}/></button>
        </div>
      </div>

      <div className="project-stage">
        <div ref={track} id="project-track" className={'project-track project-track-loop' + (dragging ? ' is-dragging' : '')}
          tabIndex={0} role="region" aria-roledescription="carousel" aria-label="Carousel dự án xoay vòng"
          onScroll={handleScroll}
          onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag}
          onPointerLeave={e => { if (drag.current && !drag.current.moved) endDrag(e) }}
          onDragStart={e => e.preventDefault()}
          onClickCapture={e => { if (suppressClick.current) { e.stopPropagation(); e.preventDefault() } }}
          onKeyDown={e => {
            if (e.target !== e.currentTarget) return
            if (e.key === 'ArrowRight') { e.preventDefault(); step(1) }
            if (e.key === 'ArrowLeft') { e.preventDefault(); step(-1) }
            if (e.key === 'Home') { e.preventDefault(); choose(0) }
            if (e.key === 'End') { e.preventDefault(); choose(count - 1) }
          }}>
          {copies.map((project, i) => {
            const focused = i === position
            return (
              <article className={'project-card' + (focused ? ' is-active' : i === position - 1 ? ' is-before' : i === position + 1 ? ' is-after' : '')} key={i + '-' + project.id}
                data-guide-project={focused ? project.id : undefined}
                aria-hidden={!focused} onClick={() => { if (!focused) moveTo(i) }}>
                <div className="project-art" inert={!focused}>
                  <img src={project.thumbnail} alt="" loading="eager" draggable={false} onError={e => {
                    if (e.currentTarget.getAttribute('src') !== project.thumbnailFallback) e.currentTarget.src = project.thumbnailFallback
                  }} />
                  <span className="project-index">{number(wrap(i) + 1)} / {project.inProgress ? 'ĐANG PHÁT TRIỂN' : project.id === 'maintix' ? 'DỰ ÁN THỰC TẬP' : 'PROJECT'}</span>
                  <button type="button" className="project-icon" onClick={() => setSelected(project)} aria-label={'Xem chi tiết ' + project.title}><ArrowUpRight size={22}/></button>
                </div>
                <div className="project-body" inert={!focused}>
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
            )
          })}
        </div>
      </div>
      <div className="project-dots" aria-label="Chọn dự án">
        {items.map((project, index) => <button key={project.id} type="button" className={index === active ? 'is-active' : ''}
          aria-label={'Chuyển tới dự án ' + number(index + 1) + ': ' + project.title} aria-current={index === active ? 'true' : undefined}
          onClick={() => choose(index)}><span/></button>)}
      </div>
      <p className="project-hint"><ArrowLeft size={13}/> Kéo hoặc vuốt ngang để xoay vòng khám phá <ArrowRight size={13}/></p>
      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  )
}

