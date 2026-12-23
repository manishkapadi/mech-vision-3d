'use client'

import { motion } from 'framer-motion'
import { Workflow as WorkflowIcon, Zap, Users, Lightbulb, Settings, CheckCircle } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/common/SectionHeading'

const benefits = [
  {
    icon: WorkflowIcon,
    title: 'Integrated Engineering Capabilities',
    description: 'Complete workflow from 3D scanning and design to prototyping and manufacturing support.',
  },
  {
    icon: Zap,
    title: 'Digital Precision',
    description: 'Advanced technology and equipment for accurate digitization, design, and production.',
  },
  {
    icon: Users,
    title: 'Flexible Project Engagement',
    description: 'Support for individual components, complete product development, or ongoing engineering partnerships.',
  },
  {
    icon: Lightbulb,
    title: 'Technical Problem-Solving',
    description: 'Engineering expertise to address complex challenges from legacy components to new designs.',
  },
  {
    icon: Settings,
    title: 'Design for Manufacturing',
    description: 'Practical engineering approach optimized for manufacturability and cost-effectiveness.',
  },
  {
    icon: CheckCircle,
    title: 'Quality-Focused Process',
    description: 'Attention to detail and commitment to delivering engineering solutions that work.',
  },
]

export function WhyChooseUs() {
  return (
    <Section background="primary">
      <Container>
        <SectionHeading
          label="Why Choose Us"
          title="Engineering Expertise You Can Rely On"
          description="We combine technical capability with practical experience to deliver reliable engineering solutions."
          align="center"
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group bg-background-secondary rounded-lg p-8 hover:shadow-lg transition-shadow duration-300"
              >
                <div className="space-y-4">
                  <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-br from-accent-primary/10 to-accent-secondary/10 rounded-lg group-hover:from-accent-primary/20 group-hover:to-accent-secondary/20 transition-colors">
                    <Icon className="w-7 h-7 text-accent-primary" />
                  </div>

                  <h3 className="text-heading-small font-display font-semibold text-text-primary">
                    {benefit.title}
                  </h3>

                  <p className="text-body-medium text-text-secondary leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
