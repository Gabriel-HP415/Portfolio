export const navLinks = [
  { label: 'Giới thiệu', href: '#hero' },
  { label: 'Dự án', href: '#projects' },
  { label: 'Kỹ năng', href: '#skills' },
  { label: 'Hành trình', href: '#experience' },
  { label: 'Liên hệ', href: '#contact' },
] as const

export const commandItems = navLinks.map(link => ({
  ...link, id: link.href.slice(1), external: false,
}))

