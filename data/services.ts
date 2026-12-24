import { images, type ImageAsset } from '@/config/images'

export interface ServicePageContent {
  image: ImageAsset
  capabilities: { title: string; description: string }
  applicationsDescription: string
  examples?: { title: string; description: string; images: ImageAsset[] }
  cta: { title: string; description: string; button: string }
}

export interface Service {
  id: string
  number: string
  title: string
  headline: string
  description: string
  subservices: string[]
  applications: string[]
  image: string
  slug: string
  page: ServicePageContent
}

export const services: Service[] = [
  {
    id: '01',
    number: '01',
    title: '3D Printing & Prototyping',
    headline: 'From Digital Concepts to Physical Reality.',
    description: 'Transform digital designs into physical components through advanced additive manufacturing and rapid prototyping.',
    subservices: [
      'FDM 3D Printing',
      'SLA / Resin 3D Printing',
      'SLS 3D Printing',
      'DMLS (Metal 3D Printing)',
      'Vacuum Casting (VC)',
      'Functional Prototypes',
      'Custom Parts & Components',
      'Product Prototyping',
      'Low-Volume Manufacturing',
    ],
    applications: [
      'Product development',
      'Functional testing',
      'Concept validation',
      'Custom component development',
      'Rapid prototyping',
    ],
    image: '3d-printing-prototyping',
    slug: '3d-printing',
    page: {
      image: images.services.printing,
      capabilities: {
        title: 'Services & Capabilities',
        description: 'Comprehensive 3D printing and prototyping services for product development and manufacturing.',
      },
      applicationsDescription: 'How our 3D printing services support your projects',
      examples: {
        title: 'Imagined in Pixels, Born in Layers',
        description: 'Every piece started as an idea — here are a few we brought to life, one layer at a time.',
        images: [images.portfolio.sculpture, images.portfolio.panda, images.portfolio.character],
      },
      cta: {
        title: 'Ready to Bring Your Design to Life?',
        description: 'Get in touch to discuss your 3D printing and prototyping requirements.',
        button: 'Start Your Project',
      },
    },
  },
  {
    id: '02',
    number: '02',
    title: '3D Scanning & Digitisation',
    headline: 'Capture Reality. Create Digital Precision.',
    description: 'Capture physical objects and transform them into accurate digital representations for inspection, design, and manufacturing applications.',
    subservices: [
      'Industrial 3D Scanning',
      'Handheld 3D Scanning',
      'Complex Surface Scanning',
      'Large Object Scanning',
      'Scan Data Processing',
      'Scan-to-CAD Conversion',
    ],
    applications: [
      'Component digitisation',
      'Existing part measurement',
      'Digital documentation',
      'Product development',
      'Inspection workflows',
    ],
    image: '3d-scanning',
    slug: '3d-scanning',
    page: {
      image: images.services.scanning,
      capabilities: {
        title: 'Scanning Services & Capabilities',
        description: 'Advanced 3D scanning technology for precise digital capture of physical components.',
      },
      applicationsDescription: 'How our 3D scanning services support your projects',
      cta: {
        title: 'Need to Digitize a Component?',
        description: 'Contact us to discuss your 3D scanning and digitization requirements.',
        button: 'Get Started',
      },
    },
  },
  {
    id: '03',
    number: '03',
    title: 'Engineering Design & Development',
    headline: 'Intelligent Design. Engineered to Perform.',
    description: 'Transform concepts, ideas, and requirements into practical engineering designs ready for development and manufacturing.',
    subservices: [
      '3D CAD Modelling',
      'Mechanical Design',
      'Product Design & Development',
      'Sheet Metal Design',
      'Machine & Fixture Design',
      '2D Manufacturing Drawings',
      'Design for Manufacturing (DFM)',
    ],
    applications: [
      'Product development',
      'Machine design',
      'Component design',
      'Manufacturing optimisation',
      'Design improvement',
    ],
    image: 'engineering-design',
    slug: 'engineering-design',
    page: {
      image: images.services.engineering,
      capabilities: {
        title: 'Design & Development Services',
        description: 'Professional engineering design services from concept to manufacturing-ready documentation.',
      },
      applicationsDescription: 'How our engineering design services support your projects',
      cta: {
        title: 'Have a Design Challenge?',
        description: "Let's discuss how we can help develop your engineering requirements.",
        button: 'Discuss Your Project',
      },
    },
  },
]
