'use client'

import { motion } from 'framer-motion'
import { Scan, PenTool, Cpu, Box } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/common/SectionHeading'

const workflowSteps = [
  {
    icon: Scan,
    title: 'Scan',
    description: 'Capture physical reality with precision 3D scanning technology',
  },
  {
    icon: PenTool,
    title: 'Design',
    description: 'Transform data into intelligent engineering designs',
  },
  {
    icon: Cpu,
    title: 'Engineer',
    description: 'Optimize for manufacturing and performance requirements',
  },
  {
    icon: Box,
    title: 'Prototype',
    description: 'Produce functional components through advanced manufacturing',
  },
]

export function Workflow() {
  return (
    <Section background="secondary">
      <Container>
        <SectionHeading
          label="Our Process"
          title="From Physical Reality to Engineered Possibilities"
          description="An integrated workflow that combines digital precision with engineering expertise."
          align="center"
          className="mb-16"
        />

        <div className="relative">
          {/* Connecting Line - Desktop */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-accent-primary/20 via-accent-secondary/40 to-accent-primary/20 -translate-y-1/2" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {workflowSteps.map((step, index) => {
              const Icon = step.icon

              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.15 }}
                  className="relative"
                >
                  <div className="bg-background-primary rounded-lg p-8 text-center space-y-4 hover:shadow-lg transition-shadow duration-300">
                    {/* Step Number */}
                    <div className="absolute -top-4 -left-4 w-10 h-10 bg-accent-primary text-white rounded-full flex items-center justify-center font-bold text-sm">
                      {index + 1}
                    </div>

                    {/* Icon */}
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-accent-primary/10 to-accent-secondary/10 rounded-full">
                      <Icon className="w-8 h-8 text-accent-primary" />
                    </div>

                    {/* Content */}
                    <h3 className="text-heading-small font-display font-semibold text-text-primary">
                      {step.title}
                    </h3>

                    <p className="text-body-medium text-text-secondary">
                      {step.description}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </Container>
    </Section>
  )
}
