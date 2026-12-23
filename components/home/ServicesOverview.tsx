'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/common/SectionHeading'
import { ImageReveal } from '@/components/common/ImageReveal'
import { services } from '@/data/services'
import { images } from '@/config/images'
import { cn } from '@/lib/utils'

const serviceImages: Record<string, any> = {
  '3d-printing-prototyping': images.services.printing,
  '3d-scanning': images.services.scanning,
  'engineering-design': images.services.engineering,
}

export function ServicesOverview() {
  return (
    <Section background="primary">
      <Container>
        <SectionHeading
          label="What We Do"
          title="Three Core Engineering Services"
          description="Comprehensive 3D technology solutions from digital capture to physical production."
          align="center"
          className="mb-16"
        />

        <div className="grid grid-cols-1 gap-8">
          {services.map((service, index) => {
            const image = serviceImages[service.image]
            const isEven = index % 2 === 0

            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="group block"
                >
                  <div
                    className={cn(
                      'grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center bg-background-secondary rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-500',
                      isEven ? '' : 'lg:grid-flow-dense'
                    )}
                  >
                    {/* Image */}
                    <div className={cn('relative', isEven ? '' : 'lg:col-start-2')}>
                      <div className="aspect-video overflow-hidden">
                        <ImageReveal
                          src={image.src}
                          alt={image.alt}
                          width={image.width}
                          height={image.height}
                          className="w-full h-full"
                        />
                      </div>
                    </div>

                    {/* Content */}
                    <div className={cn('p-8 lg:p-12', isEven ? '' : 'lg:col-start-1')}>
                      <div className="space-y-4">
                        <span className="inline-block text-5xl font-display font-bold text-accent-primary/20">
                          {service.number}
                        </span>

                        <h3 className="text-heading-medium font-display font-semibold text-text-primary group-hover:text-accent-primary transition-colors">
                          {service.title}
                        </h3>

                        <p className="text-xl font-medium text-text-secondary italic">
                          {service.headline}
                        </p>

                        <p className="text-body-medium text-text-secondary leading-relaxed">
                          {service.description}
                        </p>

                        <div className="flex flex-wrap gap-2 pt-4">
                          {service.subservices.slice(0, 4).map((sub, i) => (
                            <span
                              key={i}
                              className="text-xs px-3 py-1.5 bg-background-primary text-text-secondary rounded-full"
                            >
                              {sub}
                            </span>
                          ))}
                          {service.subservices.length > 4 && (
                            <span className="text-xs px-3 py-1.5 bg-background-primary text-text-secondary rounded-full">
                              +{service.subservices.length - 4} more
                            </span>
                          )}
                        </div>

                        <div className="pt-4">
                          <span className="inline-flex items-center gap-2 text-accent-primary font-medium group-hover:gap-4 transition-all">
                            Explore
                            <ArrowRight className="w-5 h-5" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </Section>
  )
}
