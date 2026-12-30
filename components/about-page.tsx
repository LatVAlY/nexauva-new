import { AboutSection } from "@/components/sections/about-section"
import { TeamSection } from "@/components/sections/team-section"
import { WorkSection } from "@/components/sections/work-section"

export function AboutPage() {
  return (
    <main className="min-h-screen pt-24">
      <AboutSection />
      <TeamSection />
      <WorkSection />
    </main>
  )
}
