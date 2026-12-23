'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/common/SectionHeading'
import { Button } from '@/components/common/Button'
import { ProjectCard } from '@/components/common/ProjectCard'
import { projects } from '@/data/projects'

const featuredProjects = projects.filter((project) => project.featured)

export function FeaturedProjects() {
  return (
    <Section background="primary">
      <Container>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
          <SectionHeading
            label="Our Work"
            title="Featured Projects"
            description="Examples of our engineering and manufacturing capabilities."
          />
          <Button href="/portfolio" variant="outline" showArrow>
            View All Projects
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <ProjectCard project={project} />
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
