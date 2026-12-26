import { skillGroups } from '../../data/skills'
import { SectionHeader } from '../ui/SectionHeader'

export function Skills() {
  return (
    <section id="skills" className="section-padding">
      <SectionHeader label="Kỹ năng" title="Công nghệ mình sử dụng" />
      <div className="grid sm:grid-cols-2 gap-5">
        {skillGroups.map(group => (
          <div key={group.title} className="glass rounded-xl p-6">
            <h3 className="text-lg font-semibold">{group.title}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {group.skills.map(skill => (
                <li className="rounded-md px-3 py-1 bg-primary-container/10 text-primary-container text-sm" key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
