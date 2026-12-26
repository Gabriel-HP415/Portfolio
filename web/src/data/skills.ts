export const skillGroups = [
  { title: 'Backend', skills: ['Java', 'Spring Boot', 'REST API', 'PHP', 'Node.js', 'Express'] },
  { title: 'Frontend', skills: ['React', 'TypeScript', 'HTML', 'CSS', 'JavaScript', 'Tailwind CSS'] },
  { title: 'Cơ sở dữ liệu', skills: ['PostgreSQL', 'SQL', 'Flyway', 'MySQL', 'SQLite'] },
  { title: 'Công cụ & cộng tác', skills: ['Git', 'GitHub', 'Docker Compose', 'WebSocket', 'Làm việc nhóm'] },
]
export const marqueeTech = skillGroups.flatMap(group => group.skills)

