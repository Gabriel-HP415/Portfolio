import { publicAsset } from '../lib/assetUrl'

export const profile = {
  name: 'Nông Hùng Phi',
  role: 'Fresher Full-stack Developer',
  major: 'Công nghệ thông tin',
  university: 'Trường Đại học Giao thông vận tải TP.HCM',
  universityShort: 'UTH · HCMC',
  universityEn: 'University of Transport Ho Chi Minh City',
  degree: 'Cử nhân Công nghệ thông tin',
  studyStartYear: 2023,
  tagline: 'NHP.DEV',
  email: 'nonghungphi412005@gmail.com',
  githubUsername: 'Gabriel-HP415',
  github: 'https://github.com/Gabriel-HP415',
  linkedin: 'https://www.linkedin.com/in/phi-nong-hung-3727303a0/',
  facebook: 'https://www.facebook.com/nong.hungphi.412005',
  graduation: '2023–2026',
  photo: publicAsset('images/nong-hung-phi.jpg'),
  cv: publicAsset('Nong-Hung-Phi-CV.pdf'),
  social: {
    github: 'https://github.com/Gabriel-HP415',
    linkedin: 'https://www.linkedin.com/in/phi-nong-hung-3727303a0/',
    facebook: 'https://www.facebook.com/nong.hungphi.412005',
    email: 'mailto:nonghungphi412005@gmail.com',
  },
} as const

