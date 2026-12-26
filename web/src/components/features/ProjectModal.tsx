import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'
import type { Project } from '../../data/projects'

type ProjectModalProps = {
  project: Project | null
  onClose: () => void
}

const fields = [
  ['Bài toán', 'problem'],
  ['Giải pháp', 'solution'],
  ['Công nghệ', 'technologies'],
  ['Thách thức', 'challenges'],
  ['Kết quả', 'results'],
  ['Bài học', 'learned'],
] as const

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (!dialog || !project) return
    dialog.showModal()
    return () => dialog.close()
  }, [project])

  if (!project) return null
  return (
    <dialog
      ref={ref}
      aria-labelledby="project-title"
      onCancel={onClose}
      onClick={event => { if (event.target === event.currentTarget) onClose() }}
      className="m-auto w-[92vw] max-w-2xl max-h-[90dvh] overflow-y-auto rounded-xl bg-surface-container text-on-surface backdrop:bg-black/70"
    >
      <div className="relative p-6 md:p-8">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-on-surface-variant hover:text-on-surface"
          aria-label="Đóng"
        >
          <X size={22} />
        </button>
        <div className="flex flex-wrap items-center gap-3 pr-8">
          <h3 id="project-title" className="font-display text-2xl font-semibold text-on-surface">{project.title}</h3>
          {project.inProgress && (
            <span className="rounded-full border border-secondary/40 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-secondary">
              Đang phát triển
            </span>
          )}
        </div>
        <p className="mt-2 font-mono text-sm text-primary-container">{project.impact}</p>
        <div className="mt-6 space-y-5">
          {fields.map(([label, key]) => (
            <div key={key}>
              <h4 className="text-label-caps text-secondary mb-1">{label}</h4>
              <p className="text-on-surface-variant text-sm leading-relaxed">{project[key]}</p>
            </div>
          ))}
        </div>
      </div>
    </dialog>
  )
}
