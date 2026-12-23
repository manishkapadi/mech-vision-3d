import Link from 'next/link'
import Image from 'next/image'
import { Container } from './Container'
import { mainNav, servicesNav } from '@/config/navigation'
import { siteConfig } from '@/config/site'
import { ExternalLink, Mail, Phone, MapPin } from 'lucide-react'

export function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-background-dark text-white">
      <Container>
        <div className="py-16 lg:py-20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-8">
            {/* Company Info */}
            <div className="lg:col-span-4">
              <Link href="/" className="inline-block mb-6 rounded-lg bg-white px-2" aria-label="MechVision 3D home">
                <Image
                  src="/logo.svg"
                  alt="MechVision 3D"
                  width={300}
                  height={100}
                  className="h-16 w-auto"
                />
              </Link>
              <p className="text-white/70 text-sm leading-relaxed mb-6 max-w-sm">
                Advanced 3D technology and engineering solutions provider specializing in 3D printing, 3D scanning, and engineering design.
              </p>
              <div className="flex gap-4">
                {siteConfig.links.linkedin && (
                  <a
                    href={siteConfig.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                    aria-label="LinkedIn"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                )}
                {siteConfig.links.twitter && (
                  <a
                    href={siteConfig.links.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                    aria-label="Twitter"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                )}
                {siteConfig.links.instagram && (
                  <a
                    href={siteConfig.links.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-colors"
                    aria-label="Instagram"
                  >
                    <ExternalLink className="w-5 h-5" />
                  </a>
                )}
              </div>
            </div>

            {/* Quick Links */}
            <div className="lg:col-span-2">
              <h3 className="text-lg font-display font-semibold mb-4">
                Quick Links
              </h3>
              <ul className="space-y-3">
                {mainNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-white/70 hover:text-white transition-colors"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div className="lg:col-span-3">
              <h3 className="text-lg font-display font-semibold mb-4">
                Services
              </h3>
              <ul className="space-y-3">
                {servicesNav.map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-sm text-white/70 hover:text-white transition-colors"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact */}
            <div className="lg:col-span-3">
              <h3 className="text-lg font-display font-semibold mb-4">
                Contact
              </h3>
              <ul className="space-y-3 text-sm text-white/70">
                <li>
                  <a
                    href={`mailto:${siteConfig.contact.email}`}
                    className="flex items-start gap-3 hover:text-white transition-colors"
                  >
                    <Mail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span className="break-all">{siteConfig.contact.email}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${siteConfig.contact.phone}`}
                    className="flex items-start gap-3 hover:text-white transition-colors"
                  >
                    <Phone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span>{siteConfig.contact.phone}</span>
                  </a>
                </li>
                <li className="flex items-start gap-3 leading-relaxed">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{siteConfig.contact.address}</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/60">
            <p>
              &copy; {currentYear} {siteConfig.name}. All rights reserved.
            </p>
            <div className="flex gap-6">
              <Link href="/privacy" className="hover:text-white transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-white transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  )
}
