'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/common/SectionHeading'
import { industries } from '@/data/industries'

export function Industries() {
  return (
    <Section background="secondary">
      <Container>
        <SectionHeading
          label="Industries"
          title="Engineering Solutions Across Sectors"
          description="We serve diverse industries with specialized technical expertise and manufacturing capabilities."
          align="center"
          className="mb-16"
        />

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {industries.map((industry, index) => (
            <motion.div
              key={industry.id}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.05 }}
            >
              <div className="group relative bg-background-primary rounded-lg p-6 md:p-8 hover:bg-accent-primary hover:shadow-lg transition-all duration-300 cursor-pointer">
                <div className="text-center space-y-3">
                  <div className="text-3xl md:text-4xl font-display font-bold text-accent-primary/20 group-hover:text-white/30 transition-colors">
                    {industry.id}
                  </div>
                  <h3 className="text-base md:text-lg font-display font-semibold text-text-primary group-hover:text-white transition-colors">
                    {industry.name}
                  </h3>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </Section>
  )
}
