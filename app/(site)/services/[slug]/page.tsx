import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Container } from '@/components/layout/Container'
import { Section } from '@/components/layout/Section'
import { SectionHeading } from '@/components/common/SectionHeading'
import { ImageReveal } from '@/components/common/ImageReveal'
import { Button } from '@/components/common/Button'
import { services } from '@/data/services'

export const dynamicParams = false

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }))
}

function findService(slug: string) {
  return services.find((service) => service.slug === slug)
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const service = findService((await params).slug)
  return service ? { title: service.title, description: service.description } : {}
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const service = findService((await params).slug)
  if (!service) notFound()
  const { page } = service

  return (
    <>
      {/* Hero */}
      <Section background="secondary" padding="normal">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-12">
            <div className="space-y-6">
              <span className="text-sm font-medium tracking-wider uppercase text-accent-primary">
                Service {service.number}
              </span>

              <h1 className="text-display-medium font-display font-bold text-text-primary">
                {service.title}
              </h1>

              <p className="text-xl font-medium text-text-secondary italic">
                {service.headline}
              </p>

              <p className="text-body-large text-text-secondary">
                {service.description}
              </p>

              <Button href="/contact" variant="primary" size="large" showArrow>
                Request a Quote
              </Button>
            </div>

            <ImageReveal
              src={page.image.src}
              alt={page.image.alt}
              width={page.image.width}
              height={page.image.height}
              className="rounded-lg aspect-video"
              priority
            />
          </div>
        </Container>
      </Section>

      {/* Services Offered */}
      <Section background="primary">
        <Container>
          <SectionHeading
            title={page.capabilities.title}
            description={page.capabilities.description}
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {service.subservices.map((subservice) => (
              <div
                key={subservice}
                className="bg-background-secondary rounded-lg p-6 hover:shadow-lg transition-shadow"
              >
                <h3 className="text-heading-small font-display font-semibold text-text-primary mb-2">
                  {subservice}
                </h3>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {/* Applications */}
      <Section background="secondary">
        <Container>
          <SectionHeading
            title="Applications"
            description={page.applicationsDescription}
            className="mb-12"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {service.applications.map((application) => (
              <div
                key={application}
                className="flex items-start gap-4 bg-background-primary rounded-lg p-6"
              >
                <div className="w-2 h-2 bg-accent-primary rounded-full mt-2 flex-shrink-0" />
                <div>
                  <h3 className="text-heading-small font-display font-semibold text-text-primary capitalize">
                    {application}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </Section>

      {page.examples && (
        <Section background="primary">
          <Container>
            <SectionHeading
              title={page.examples.title}
              description={page.examples.description}
              className="mb-12"
            />

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {page.examples.images.map((image) => (
                <ImageReveal
                  key={image.src}
                  src={image.src}
                  alt={image.alt}
                  width={image.width}
                  height={image.height}
                  className="rounded-lg aspect-[4/5]"
                />
              ))}
            </div>
          </Container>
        </Section>
      )}

      {/* CTA */}
      <Section background="dark">
        <Container>
          <div className="max-w-3xl mx-auto text-center space-y-6">
            <h2 className="text-heading-large font-display font-bold">{page.cta.title}</h2>
            <p className="text-body-large text-white/80">{page.cta.description}</p>
            <Button href="/contact" variant="primary" size="large" showArrow>
              {page.cta.button}
            </Button>
          </div>
        </Container>
      </Section>
    </>
  )
}
