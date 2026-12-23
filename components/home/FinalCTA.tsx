'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { Button } from '@/components/common/Button'

export function FinalCTA() {
  return (
    <Section background="dark" padding="normal">
      <Container>
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-display-medium font-display font-bold mb-6">
              Have a Component, Concept or Challenge?
            </h2>

            <p className="text-body-large text-white/80 mb-10">
              Let's turn your engineering requirements into practical solutions. Get in touch to discuss your project needs.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button href="/contact" variant="primary" size="large" showArrow>
                Discuss Your Project
              </Button>
              <Button href="/services" variant="outline" size="large" className="border-white text-white hover:bg-white hover:text-text-primary">
                Learn About Our Services
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="pt-8 border-t border-white/10"
          >
            <p className="text-body-medium text-white/70">
              Whether you need a single component scanned, a complete product designed, or ongoing engineering support, we're ready to help.
            </p>
          </motion.div>
        </div>
      </Container>
    </Section>
  )
}
