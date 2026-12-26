import auraThumbFallback from '../assets/projects/aura.svg'
import carRentalThumbFallback from '../assets/projects/car-rental.svg'
import hydromateThumbFallback from '../assets/projects/hydromate.svg'
import realtimeChatThumbFallback from '../assets/projects/realtime-chat.svg'
import skincareThumbFallback from '../assets/projects/skincare.svg'
import { publicAsset } from '../lib/assetUrl'

export type Project = {
  id: string
  title: string
  thumbnail: string
  thumbnailFallback: string
  stack: string[]
  github?: string
  demo?: string
  inProgress?: boolean
  impact: string
  problem: string
  solution: string
  technologies: string
  challenges: string
  results: string
  learned: string
  featured?: boolean
}

export const projectThumbFallbacks: Record<string, string> = {
  aura: auraThumbFallback,
  'car-rental': carRentalThumbFallback,
  messzola: realtimeChatThumbFallback,
  hydromate: hydromateThumbFallback,
  skincare: skincareThumbFallback,
}

export const projects: Project[] = [
  {
    id: 'maintix',
    title: 'Maintix – Hệ thống quản lý bảo trì thiết bị (CMMS)',
    thumbnail: publicAsset('images/projects/maintix.svg'),
    thumbnailFallback: publicAsset('images/projects/maintix.svg'),
    stack: ['React', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL'],
    github: 'https://github.com/Gabriel-HP415/Maintix',
    impact: 'Dự án thực tập tại UTH: quản lý bảo trì thiết bị với giao diện web, REST API và cập nhật dữ liệu thời gian thực.',
    problem: 'Cần hệ thống hỗ trợ quản lý và theo dõi công tác bảo trì thiết bị tập trung.',
    solution: 'Tham gia hệ thống full-stack; đóng góp phát triển dashboard người dùng và chức năng đăng ký, xác thực với React, TypeScript, Java và Spring Boot.',
    technologies: 'React, TypeScript, Java, Spring Boot, PostgreSQL, JWT, WebSocket/STOMP, Redis, MinIO và Docker Compose.',
    challenges: 'Tích hợp giao diện với REST API và chức năng xác thực trong hệ thống full-stack.',
    results: 'Dự án gồm 14 trang giao diện và 41 REST API. Đây là quy mô tổng thể của dự án, không phải số lượng chức năng cá nhân thực hiện.',
    learned: 'Kinh nghiệm phối hợp phát triển frontend và backend, tích hợp API và xác thực.',
    featured: true,
  },

  {
    id: 'aura',
    title: 'AURA — Hệ thống sàng lọc sức khỏe mạch máu võng mạc',
    thumbnail: publicAsset('images/projects/aura-design.svg'),
    thumbnailFallback: auraThumbFallback,
    stack: ['Microservices', 'AI/ML', 'Java', 'Spring Boot', 'Docker'],
    github: 'https://github.com/IT-JuanDoo/AURA-Retinal-Screening-System',
    impact:
      'Hệ thống sàng lọc và phân tích sức khỏe mạch máu võng mạc sử dụng AI, được xây dựng với kiến trúc Microservices.',
    problem:
      'Sàng lọc võng mạc thủ công tốn thời gian, khó mở rộng; một monolith khó tách xử lý AI, dữ liệu bệnh nhân và báo cáo.',
    solution:
      'Thiết kế microservices cho tiếp nhận ảnh, phân tích AI và báo cáo với API rõ ràng và xử lý bất đồng bộ cho inference.',
    technologies:
      'Microservices, REST API, tích hợp pipeline AI, Docker, cơ sở dữ liệu cho hồ sơ sàng lọc.',
    challenges:
      'Phân ranh giới service, quản lý job AI chạy lâu và đồng bộ luồng dữ liệu giữa các service.',
    results:
      'Hoàn thiện luồng sàng lọc từ tải ảnh lên đến kết quả phân tích sức khỏe mạch máu võng mạc.',
    learned: 'Microservices phù hợp khi các thành phần xử lý AI, dữ liệu và giao diện cần mở rộng và cập nhật độc lập.',
    featured: true,
  },
  {
    id: 'car-rental',
    title: 'CarRental — Website thuê xe tự lái',
    thumbnail: publicAsset('images/projects/car-rental-design.svg'),
    thumbnailFallback: carRentalThumbFallback,
    stack: ['PHP', 'MySQL', 'Tailwind CSS', 'VNPAY'],
    github: 'https://github.com/Gabriel-HP415/laptrinhweb',
    impact:
      'Website cho thuê xe tự lái: đặt xe, thanh toán VNPAY, đánh giá; người dùng có thể thuê xe và đăng xe cho thuê.',
    problem:
      'Thiếu nền tảng tập trung cho đặt xe, kiểm tra trùng lịch và thanh toán; admin/host/user cần phân quyền rõ.',
    solution:
      'CarRental (đồ án Lập trình Web): module client, host dashboard, admin; kiểm tra lịch realtime, tự hủy đơn chưa thanh toán.',
    technologies:
      'PHP 7.4+, MySQL, Tailwind CSS, JavaScript, VNPAY Sandbox, FullCalendar, Chart.js, Apache/XAMPP.',
    challenges:
      'Trùng lịch đặt xe, upload nhiều ảnh/xe, session auth và phân quyền user/host/admin.',
    results:
      'Luồng đầy đủ: tìm xe → đặt → VNPAY → đánh giá; host quản lý xe & doanh thu; admin giám sát hệ thống.',
    learned: 'Mô hình booking + payment state machine quan trọng hơn CRUD đơn thuần trên PHP thuần.',
    featured: true,
  },
  {
    id: 'messzola',
    title: 'MessZola — Ứng dụng nhắn tin thời gian thực',
    thumbnail: publicAsset('images/projects/messzola-design.svg'),
    thumbnailFallback: realtimeChatThumbFallback,
    stack: ['Node.js', 'Express', 'WebSocket', 'WebRTC'],
    github: 'https://github.com/Gabriel-HP415/laptrinhmang-CuoiKy',
    impact:
      'Ứng dụng chat thời gian thực (đồ án Lập trình Mạng): nhắn 1-1/nhóm, gọi video, gửi file, hiển thị trạng thái đang nhập.',
    problem:
      'Cần demo đầy đủ kiến thức mạng: HTTP REST, WebSocket, peer connection và lưu trữ tin nhắn bền vững.',
    solution:
      'MessZola: backend Express + WS + WebRTC; frontend SPA; sql.js (SQLite in-memory + file persistence).',
    technologies:
      'Node.js, Express, WebSocket, WebRTC, JWT, sql.js, HTML/CSS/JS, kiến trúc feature-based (server/web).',
    challenges:
      'Reconnect WS, đồng bộ room/chat, signaling cho gọi video nhiều người và cache UX phía client.',
    results:
      'Chat 1-1/nhóm, quản lý bạn bè, gọi video (mic/camera/screen share), gửi file trong khung chat.',
    learned: 'Real-time app cần tách rõ REST, WS events và RTC signaling — contract rõ từng kênh.',
    featured: true,
  },
  {
    id: 'hydromate',
    title: 'HydroMate — Nhắc nhở và theo dõi uống nước',
    thumbnail: publicAsset('images/projects/hydromate-design.svg'),
    thumbnailFallback: hydromateThumbFallback,
    stack: ['Kotlin', 'Android', 'Room', 'MVVM'],
    github: 'https://github.com/JunnDung/HydroMate',
    demo: 'https://www.figma.com/design/JN0qfdtBa8DQmStykPkG8H/LTTBDiDong?node-id=0-1',
    impact:
      'Ứng dụng Android (Kotlin) nhắc nhở uống nước thông minh, theo dõi lượng nước và gợi ý mục tiêu — đồ án lập trình di động.',
    problem:
      'Người dùng khó duy trì thói quen uống đủ nước; app báo thức thông thường không thích ứng thói quen.',
    solution:
      'Nhắc nhở theo lịch, ghi nhận lượng nước, biểu đồ ngày/tuần/tháng, gợi ý mục tiêu theo hồ sơ cá nhân.',
    technologies:
      'Kotlin, Android SDK, Room/SQLite, MVVM, Notification, Material UI theo Figma.',
    challenges: 'Thông báo nền ổn định, lưu lịch sử và state cho biểu đồ thống kê.',
    results:
      'Hoàn thành đồ án nhóm: nhắc nhở, dashboard, gợi ý lượng nước và tin nhắn động viên.',
    learned: 'Mobile cần thiết kế dữ liệu local vững trước khi thêm tính năng “thông minh”.',
    featured: true,
  },
  {
    id: 'skincare',
    title: 'Skin Care — Quản lý dịch vụ chăm sóc da',
    thumbnail: publicAsset('images/projects/skincare-design.svg'),
    thumbnailFallback: skincareThumbFallback,
    stack: ['Java', 'Spring Boot', 'MySQL', 'REST'],
    inProgress: true,
    impact:
      'Hệ thống quản lý dịch vụ chăm sóc da: lịch hẹn, gói dịch vụ, khách hàng và nhân viên — đang phát triển.',
    problem:
      'Spa/clinic cần một hệ thống thống nhất thay vì sổ hẹn và Excel cho khách, dịch vụ và lịch làm việc.',
    solution:
      'Thiết kế module quản lý dịch vụ, đặt lịch, hồ sơ khách và phân quyền staff/admin (đang triển khai).',
    technologies: 'Spring Boot, MySQL, REST API, JPA — kiến trúc backend-first.',
    challenges: 'Mô hình lịch hẹn trùng ca, gói dịch vụ combo và workflow trạng thái đơn dịch vụ.',
    results: 'Đã hoàn thành phần thiết kế và khung ứng dụng; các module nghiệp vụ đang được bổ sung.',
    learned: 'Ưu tiên domain model (appointment + service catalog) trước khi làm UI chi tiết.',
    featured: true,
  },
]


