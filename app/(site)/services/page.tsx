import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { ImageReveal } from '@/components/common/ImageReveal'
import { services } from '@/data/services'
import { images } from '@/config/images'
import { FinalCTA } from '@/components/home/FinalCTA'
import { cn } from '@/lib/utils'
import { PageHero } from '@/components/common/PageHero'

export const metadata: Metadata = {
  title: 'Services',
  description: 'Comprehensive 3D technology and engineering services including 3D printing, 3D scanning, and engineering design.',
}

const serviceImages: Record<string, any> = {
  '3d-printing-prototyping': images.services.printing,
  '3d-scanning': images.services.scanning,
  'engineering-design': images.services.engineering,
}

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Comprehensive"
        highlight="Engineering Solutions"
        description="Three integrated services that take your projects from concept to reality through digital precision and manufacturing expertise."
      />

      {/* Services Grid */}
      <Section background="primary">
        <Container>
          <div className="grid grid-cols-1 gap-16">
            {services.map((service, index) => {
              const image = serviceImages[service.image]
              const isEven = index % 2 === 0

              return (
                <div
                  key={service.id}
                  className={cn(
                    'grid grid-cols-1 lg:grid-cols-2 gap-12 items-center',
                    isEven ? '' : 'lg:grid-flow-dense'
                  )}
                >
                  <div className={cn('', isEven ? '' : 'lg:col-start-2')}>
                    <Link href={`/services/${service.slug}`}>
                      <ImageReveal
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        className="rounded-lg aspect-video hover:shadow-xl transition-shadow duration-300"
                      />
                    </Link>
                  </div>

                  <div className={cn('space-y-6', isEven ? '' : 'lg:col-start-1')}>
                    <span className="text-4xl font-display font-bold text-accent-primary/30">
                      {service.number}
                    </span>

                    <div>
                      <h2 className="text-heading-large font-display font-semibold text-text-primary mb-3">
                        {service.title}
                      </h2>
                      <p className="text-xl font-medium text-text-secondary italic mb-4">
                        {service.headline}
                      </p>
                      <p className="text-body-medium text-text-secondary">
                        {service.description}
                      </p>
                    </div>

                    <div>
                      <h3 className="text-sm font-semibold text-text-primary uppercase tracking-wider mb-3">
                        Services Include:
                      </h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {service.subservices.map((sub, i) => (
                          <li key={i} className="flex items-start gap-2 text-body-small text-text-secondary">
                            <span className="text-accent-primary mt-1">•</span>
                            <span>{sub}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <Link
                      href={`/services/${service.slug}`}
                      aria-label={`Explore ${service.title}`}
                      className="inline-flex items-center gap-2 text-accent-primary font-medium hover:gap-4 transition-all group"
                    >
                      Explore
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                  </div>
                </div>
              )
            })}
          </div>
        </Container>
      </Section>

      <FinalCTA />
    </>
  )
}
