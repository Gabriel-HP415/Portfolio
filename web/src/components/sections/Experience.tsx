import { GraduationCap, Braces, ArrowUpRight } from 'lucide-react'
import { profile } from '../../data/profile'
import { education } from '../../data/experience'

export function Experience() {
  return (
    <section id="experience" className="section-padding">
      <div className="section-heading"><div><p className="text-label-caps text-secondary">03 / MY JOURNEY</p><h2>Hành trình của mình<span>.</span></h2><p>Khởi đầu từ nền tảng công nghệ thông tin và học hỏi qua những dự án thực tế.</p></div></div>
      <div className="experience-grid">
        <article className="experience-card">
          <div className="experience-icon"><Braces size={24}/></div>
          <p className="text-label-caps text-secondary">2026 / THỰC TẬP</p>
          <h3>Thực tập sinh CNTT</h3>
          <p className="text-on-surface-variant">{profile.university}</p>
          <p className="mt-4">Tham gia xây dựng Maintix – hệ thống quản lý bảo trì thiết bị (CMMS). Đóng góp phát triển dashboard người dùng và chức năng đăng ký, xác thực bằng React, TypeScript, Java và Spring Boot.</p>
          <a className="inline-flex gap-2 items-center mt-5 text-primary-container font-semibold" href="https://github.com/Gabriel-HP415/Maintix" target="_blank" rel="noreferrer">Xem dự án Maintix <ArrowUpRight size={17}/></a>
        </article>
        <article className="experience-card">
          <div className="experience-icon"><GraduationCap size={24}/></div>
          <p className="text-label-caps text-secondary">2023–2026 / HỌC VẤN</p>
          <h3>{education.degree}</h3>
          <p className="text-on-surface-variant">{education.institution}</p>
          <img src={education.logo} alt="Logo trường UTH" className="mt-5 w-44 sm:w-48 max-w-full h-auto object-contain bg-white p-3 rounded-xl" loading="lazy"/>
        </article>
      </div>
    </section>
  )
}

