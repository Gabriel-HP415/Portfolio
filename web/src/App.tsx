import { AmbientBackground } from './components/layout/AmbientBackground'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { ScrollProgress } from './components/layout/ScrollProgress'
import { ThemeToggle } from './components/features/ThemeToggle'
import { Contact } from './components/sections/Contact'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/Hero'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'
export default function App() {
  return (
    <>
      <ScrollProgress />
      <AmbientBackground />
      <Navbar />
      <ThemeToggle />

      <main className="relative z-10 mx-auto max-w-[1200px] px-6">
        <Hero />
        <Projects />
        <Skills />
        <Experience />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
