import { Braces, Database, Layers3, Workflow } from 'lucide-react'
import { skillGroups } from '../../data/skills'
const icons = [Braces, Layers3, Database, Workflow]
export function Skills() {
  return (
    <section id="skills" className="section-padding">
      <div className="section-heading"><div><p className="text-label-caps text-secondary">02 / TOOLKIT</p><h2>Công nghệ mình sử dụng<span>.</span></h2><p>Từ giao diện đến hệ thống phía máy chủ.</p></div></div>
      <div className="skills-grid">
        {skillGroups.map((group, index) => {
          const Icon = icons[index]
          return <article key={group.title} className="skill-card"><span className="skill-index">0{index + 1}</span><Icon size={29} className="text-primary-container"/><h3>{group.title}</h3>
            <ul>{group.skills.map(skill => <li key={skill}>{skill}</li>)}</ul></article>
        })}
      </div>
    </section>
  )
}

