import Navbar from '@/components/Navbar'
import HeroScroll from '@/components/HeroScroll'
import ManifestoSection from '@/components/ManifestoSection'
import PlaneMorph from '@/components/PlaneMorph'
import SpecsSection from '@/components/SpecsSection'
import ExperienceSection from '@/components/ExperienceSection'
import Globe from '@/components/Globe'
import ContactSection from '@/components/ContactSection'
import Footer from '@/components/Footer'

export default function HomePage() {
  return (
    <main className="bg-void">
      <Navbar />
      <HeroScroll />
      <ManifestoSection />
      <PlaneMorph />
      <SpecsSection />
      <ExperienceSection />
      <Globe />
      <ContactSection />
      <Footer />
    </main>
  )
}
