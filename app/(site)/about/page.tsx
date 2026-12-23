import type { Metadata } from 'next'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/common/SectionHeading'
import { ImageReveal } from '@/components/common/ImageReveal'
import { images } from '@/config/images'
import { FinalCTA } from '@/components/home/FinalCTA'
import { PageHero } from '@/components/common/PageHero'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about our engineering capabilities, approach, and commitment to delivering practical 3D technology solutions.',
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        title="Engineering Excellence Through"
        highlight="Digital Innovation"
        description="We bridge the gap between physical components and digital design through advanced 3D technology and practical engineering expertise."
      />

      {/* Our Approach */}
      <Section background="primary">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <div className="space-y-6">
              <SectionHeading
                label="Our Approach"
                title="Integrated 3D Technology Solutions"
                description="We provide comprehensive engineering services that combine digital precision with manufacturing expertise."
              />

              <div className="space-y-4 text-body-medium text-text-secondary">
                <p>
                  Our integrated approach combines three core capabilities: precision 3D scanning for digital capture, intelligent engineering design, and advanced additive manufacturing for prototyping.
                </p>

                <p>
                  This integrated workflow enables us to support projects at any stage—from digitizing existing components and developing new designs to creating functional prototypes and supporting manufacturing processes.
                </p>

                <p>
                  We work with both B2B clients including manufacturing, automotive, and industrial companies, and B2C customers such as inventors, designers, and startups who need engineering and prototyping support.
                </p>
              </div>
            </div>

            <ImageReveal
              src={images.services.printing.src}
              alt={images.services.printing.alt}
              width={images.services.printing.width}
              height={images.services.printing.height}
              className="rounded-lg aspect-video"
            />
          </div>
        </Container>
      </Section>

      {/* Technical Capabilities */}
      <Section background="secondary">
        <Container>
          <SectionHeading
            label="Capabilities"
            title="Engineering & Manufacturing Technology"
            align="center"
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              {
                title: 'Advanced 3D Scanning',
                description: 'Industrial and handheld 3D scanning equipment for precise digital capture of components and assemblies.',
              },
              {
                title: 'CAD Engineering',
                description: 'Professional 3D CAD modeling, mechanical design, and engineering documentation using industry-standard software.',
              },
              {
                title: 'Additive Manufacturing',
                description: 'FDM and SLA 3D printing capabilities for functional prototypes and custom component production.',
              },
              {
                title: 'Design for Manufacturing',
                description: 'Engineering expertise in optimizing designs for manufacturability, cost-effectiveness, and performance.',
              },
            ].map((capability, index) => (
              <div
                key={index}
                className="bg-background-primary rounded-lg p-8 space-y-3"
              >
                <h3 className="text-heading-small font-display font-semibold text-text-primary">
                  {capability.title}
                </h3>
                <p className="text-body-medium text-text-secondary">
                  {capability.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Mission */}
      <Section background="primary">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <SectionHeading
              label="Our Mission"
              title="Making Advanced Engineering Accessible"
              align="center"
            />

            <p className="text-body-large text-text-secondary">
              We aim to make advanced 3D technology and engineering capabilities accessible to businesses and individuals who need practical solutions for product development, component recreation, and manufacturing support.
            </p>

            <p className="text-body-large text-text-secondary">
              Through our integrated services and technical expertise, we help clients turn concepts into reality, solve complex engineering challenges, and bring products to market efficiently.
            </p>
          </div>
        </Container>
      </Section>

      <FinalCTA />
    </>
  )
}
