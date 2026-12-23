'use client'

import { motion } from 'framer-motion'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { ImageReveal } from '@/components/common/ImageReveal'
import { images } from '@/config/images'

export function CompanyIntro() {
  return (
    <Section background="secondary">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <ImageReveal
              src={images.intro.src}
              alt={images.intro.alt}
              width={images.intro.width}
              height={images.intro.height}
              objectPosition={images.intro.objectPosition}
              className="rounded-lg aspect-video"
            />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            <span className="text-sm font-medium tracking-wider uppercase text-accent-primary">
              Who We Are
            </span>

            <h2 className="text-heading-large font-display font-semibold text-text-primary">
              Integrated Engineering Capabilities for Complex Challenges
            </h2>

            <div className="space-y-4 text-body-large text-text-secondary">
              <p>
                We provide comprehensive 3D technology and engineering solutions that bridge the gap between physical components and digital design. Our integrated approach combines advanced scanning, precision engineering, and additive manufacturing capabilities.
              </p>

              <p>
                Whether you need to digitize existing components, develop new designs, create functional prototypes, or recreate legacy parts, our technical expertise and modern equipment deliver practical engineering solutions.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 pt-6">
              <div>
                <div className="text-heading-medium font-display font-bold text-accent-primary mb-2">
                  4
                </div>
                <p className="text-sm text-text-secondary">Core Service Areas</p>
              </div>
              <div>
                <div className="text-heading-medium font-display font-bold text-accent-primary mb-2">
                  360°
                </div>
                <p className="text-sm text-text-secondary">Engineering Support</p>
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </Section>
  )
}
