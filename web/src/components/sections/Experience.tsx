import { education } from '../../data/experience'

export function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="flex flex-wrap items-center gap-6">
        <img src={education.logo} alt="" className="w-20 bg-white p-2 rounded-xl" />
        <div>
          <p className="text-label-caps text-secondary">Học vấn · {education.period}</p>
          <h2 className="text-2xl font-semibold my-2">{education.degree}</h2>
          <p className="text-on-surface-variant">{education.institution}</p>
        </div>
      </div>
    </section>
  )
}
