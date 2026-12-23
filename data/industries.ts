export interface Industry {
  id: string
  name: string
  description: string
  applications: string[]
  slug: string
}

export const industries: Industry[] = [
  {
    id: '01',
    name: 'Automotive',
    description: 'Advanced engineering solutions for automotive components, prototyping, and manufacturing support.',
    applications: [
      'Component prototyping',
      'Fixture design',
      'Legacy part recreation',
      'Quality inspection',
    ],
    slug: 'automotive',
  },
  {
    id: '02',
    name: 'Manufacturing',
    description: 'Comprehensive manufacturing support from design to production tooling and quality control.',
    applications: [
      'Production tooling',
      'Custom fixtures',
      'Quality control',
      'Process optimization',
    ],
    slug: 'manufacturing',
  },
  {
    id: '03',
    name: 'Industrial Machinery',
    description: 'Engineering design and component development for industrial equipment and machinery.',
    applications: [
      'Machine design',
      'Component development',
      'Replacement parts',
      'Equipment upgrades',
    ],
    slug: 'industrial-machinery',
  },
  {
    id: '04',
    name: 'Consumer Products',
    description: 'Product design and prototyping services for consumer goods and retail products.',
    applications: [
      'Product prototyping',
      'Design validation',
      'Market testing',
      'Manufacturing preparation',
    ],
    slug: 'consumer-products',
  },
  {
    id: '05',
    name: 'Aerospace & Defence',
    description: 'Precision engineering and manufacturing support for aerospace and defense applications.',
    applications: [
      'Component inspection',
      'Precision prototyping',
      'Design validation',
    ],
    slug: 'aerospace-defence',
  },
  {
    id: '06',
    name: 'Medical Equipment',
    description: 'Specialized engineering services for medical devices and healthcare equipment.',
    applications: [
      'Device prototyping',
      'Custom components',
      'Design iteration',
      'Precision manufacturing',
    ],
    slug: 'medical-equipment',
  },
  {
    id: '07',
    name: 'Electrical & Electronics',
    description: 'Engineering design and prototyping for electronic enclosures and components.',
    applications: [
      'Enclosure design',
      'Component housing',
      'Thermal management',
      'Custom connectors',
    ],
    slug: 'electrical-electronics',
  },
]
