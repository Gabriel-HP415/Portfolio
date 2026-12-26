export const skillGroups = [
  { title: 'Backend', skills: ['Java', 'Spring Boot', 'PHP', 'Node.js', 'Express', 'REST API'] },
  { title: 'Frontend', skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Tailwind CSS'] },
  { title: 'Cơ sở dữ liệu', skills: ['MySQL', 'SQLite', 'Thiết kế cơ sở dữ liệu'] },
  { title: 'Công cụ và công nghệ khác', skills: ['Git', 'GitHub', 'Docker', 'WebSocket', 'Python', 'C++', 'Android'] },
]

export const marqueeTech = skillGroups.flatMap(group => group.skills)
