import { Hero } from '@/components/home/Hero'
import { CompanyIntro } from '@/components/home/CompanyIntro'
import { ServicesOverview } from '@/components/home/ServicesOverview'
import { Workflow } from '@/components/home/Workflow'
import { FeaturedProjects } from '@/components/home/FeaturedProjects'
import { Industries } from '@/components/home/Industries'
import { WhyChooseUs } from '@/components/home/WhyChooseUs'
import { FinalCTA } from '@/components/home/FinalCTA'

export default function HomePage() {
  return (
    <>
      <Hero />
      <CompanyIntro />
      <ServicesOverview />
      <Workflow />
      <FeaturedProjects />
      <Industries />
      <WhyChooseUs />
      <FinalCTA />
    </>
  )
}
