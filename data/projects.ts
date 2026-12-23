import { images } from '@/config/images'

interface ProjectBase {
  id: string
  title: string
  description: string
  category: ProjectCategory
  services: string[]
  slug: string
  featured?: boolean
}

export type Project = ProjectBase &
  ({ video: string } | { image: string; imageFit?: 'cover' | 'contain' })

export const projects: Project[] = [
  {
    id: '01',
    title: 'Industrial Plant Scale Model',
    category: 'Industry Projects',
    description: 'A multi-level plant layout model with structural frames, stairways, piping and process equipment.',
    video: images.videos.printing3,
    services: ['Engineering Design & Development', '3D Printing & Prototyping'],
    slug: 'industrial-plant-model',
    featured: true,
  },
  {
    id: '02',
    title: 'Water Storage Tank Model',
    category: 'Industry Projects',
    description: 'A presentation model of a storage tank installation with a cut-away view, valves and landscaped base.',
    video: images.videos.printing2,
    services: ['Engineering Design & Development', '3D Printing & Prototyping'],
    slug: 'water-tank-model',
    featured: true,
  },
  {
    id: '03',
    title: 'Scale Model in Display Case',
    category: 'Industry Projects',
    description: 'A detailed scale model of an industrial assembly and its support frame, presented in a custom acrylic display case.',
    image: '/work-images-videos/scale-model-display.jpeg',
    services: ['Engineering Design & Development', '3D Printing & Prototyping'],
    slug: 'industrial-scale-model',
  },
  {
    id: '04',
    title: 'Transparent Tracked Chassis Prototype',
    category: 'Industry Projects',
    description: 'A working tracked-vehicle prototype with clear structural parts, sprung suspension and individually linked track segments.',
    image: '/work-images-videos/tracked-chassis-prototype.jpeg',
    services: ['Engineering Design & Development', '3D Printing & Prototyping'],
    slug: 'tracked-chassis-prototype',
  },
  {
    id: '05',
    title: 'Custom Mounting Plate',
    category: 'Industry Projects',
    description: 'A functional base plate with precisely located bosses and pins, designed and printed to fit an exact assembly.',
    image: '/work-images-videos/mounting-fixture-plate.jpeg',
    services: ['Engineering Design & Development', '3D Printing & Prototyping'],
    slug: 'custom-mounting-plate',
  },
  {
    id: '06',
    title: 'Small-Batch Functional Parts',
    category: 'Industry Projects',
    description: 'A repeatable short production run of matching handles and clip components, ready for assembly.',
    image: '/work-images-videos/batch-production-parts.jpeg',
    imageFit: 'contain',
    services: ['3D Printing & Prototyping'],
    slug: 'small-batch-parts',
  },
  {
    id: '07',
    title: 'Hanuman Idol with Gold Finish',
    category: 'Product Manufacturing Prototypes',
    description: 'A finely detailed devotional idol with an ornate halo and bell, finished in a rich metallic gold.',
    video: images.videos.printing1,
    services: ['3D Printing & Prototyping'],
    slug: 'hanuman-idol',
    featured: true,
  },
  {
    id: '08',
    title: 'Detailed Relief Sculpture',
    category: 'Product Manufacturing Prototypes',
    description: 'High-detail 3D printed sculptural artwork demonstrating precision and surface quality capabilities.',
    image: '/work-images-videos/3d-printing-4.jpeg',
    services: ['3D Printing & Prototyping'],
    slug: 'relief-sculpture',
  },
  {
    id: '09',
    title: 'Multi-Material Character Figure',
    category: 'Product Manufacturing Prototypes',
    description: 'Dual-color 3D printed figure showcasing multi-material printing capabilities.',
    image: '/work-images-videos/3d-printing-5.jpeg',
    services: ['3D Printing & Prototyping'],
    slug: 'panda-figure',
  },
  {
    id: '10',
    title: 'Precision Character Prototype',
    category: 'Product Manufacturing Prototypes',
    description: 'Color 3D printed prototype demonstrating precision detail and surface finish quality.',
    image: '/work-images-videos/3d-printing-6.jpeg',
    services: ['3D Printing & Prototyping'],
    slug: 'character-prototype',
  },
  {
    id: '11',
    title: 'Seated Sage Figure',
    category: 'Product Manufacturing Prototypes',
    description: 'A serene, finely painted devotional figure with sculpted rudraksha beads, flowing hair and natural drapery.',
    image: '/work-images-videos/seated-sage-figure.jpeg',
    services: ['3D Printing & Prototyping'],
    slug: 'seated-sage-figure',
  },
  {
    id: '12',
    title: 'Hummingbird Wall Art',
    category: 'Product Manufacturing Prototypes',
    description: 'A sculptural wall piece with hundreds of layered feathers, printed to catch light and shadow.',
    image: '/work-images-videos/hummingbird-wall-art.jpeg',
    services: ['3D Printing & Prototyping'],
    slug: 'hummingbird-wall-art',
    featured: true,
  },
  {
    id: '13',
    title: 'Lotus Tealight Holder',
    category: 'Product Manufacturing Prototypes',
    description: 'A blooming lotus with translucent petals that glow softly around a tealight.',
    image: '/work-images-videos/lotus-tealight-holder.jpeg',
    services: ['3D Printing & Prototyping'],
    slug: 'lotus-tealight-holder',
  },
  {
    id: '14',
    title: 'Shrinathji Decorative Mask',
    category: 'Product Manufacturing Prototypes',
    description: 'A vibrant, hand-finished devotional mask with intricate crown, peacock feather and jewelled detailing.',
    image: '/work-images-videos/shrinathji-mask.jpeg',
    services: ['3D Printing & Prototyping'],
    slug: 'shrinathji-mask',
  },
  {
    id: '15',
    title: 'Photo-to-Figurine Portrait Bust',
    category: 'Customised Products',
    description: 'A lifelike, hand-painted bust recreated from a single photograph — every wrinkle, jewel and fold of the saree captured.',
    image: '/work-images-videos/portrait-bust.jpeg',
    services: ['Engineering Design & Development', '3D Printing & Prototyping'],
    slug: 'portrait-bust',
    featured: true,
  },
  {
    id: '16',
    title: 'Personalised Cyclist Trophy',
    category: 'Customised Products',
    description: 'A custom gold-and-silver trophy featuring a likeness of the recipient, complete with a fully spoked bicycle.',
    image: '/work-images-videos/cyclist-trophy.jpeg',
    services: ['Engineering Design & Development', '3D Printing & Prototyping'],
    slug: 'cyclist-trophy',
    featured: true,
  },
  {
    id: '17',
    title: 'Custom Devanagari Nameplate',
    category: 'Customised Products',
    description: 'A personalised home nameplate with raised Marathi lettering, ornate border and a hand-painted peacock.',
    image: '/work-images-videos/custom-nameplate.jpeg',
    imageFit: 'contain',
    services: ['Engineering Design & Development', '3D Printing & Prototyping'],
    slug: 'custom-nameplate',
  },
]

export const projectCategories = [
  'Industry Projects',
  'Product Manufacturing Prototypes',
  'Customised Products',
] as const

export type ProjectCategory = (typeof projectCategories)[number]
