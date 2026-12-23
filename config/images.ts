export interface ImageAsset {
  src: string
  alt: string
  width: number
  height: number
  objectPosition?: string
}

export const images = {
  services: {
    printing: {
      src: '/services-images/3d-printing-prototyping.png',
      alt: '3D printer creating an intricate geometric vase prototype',
      width: 1542,
      height: 864,
      objectPosition: 'center',
    },
    scanning: {
      src: '/services-images/3d-scanning.png',
      alt: 'Industrial 3D scanner digitizing a mechanical component',
      width: 1542,
      height: 864,
      objectPosition: 'center',
    },
    engineering: {
      src: '/services-images/engineering-design.png',
      alt: 'CAD engineering workstation displaying complex mechanical assembly',
      width: 1540,
      height: 866,
      objectPosition: 'center',
    },
  },
  portfolio: {
    sculpture: {
      src: '/work-images-videos/3d-printing-4.jpeg',
      alt: '3D printed detailed sculptural relief artwork',
      width: 960,
      height: 1280,
      objectPosition: 'center',
    },
    panda: {
      src: '/work-images-videos/3d-printing-5.jpeg',
      alt: '3D printed dual-color panda figure demonstrating multi-material printing',
      width: 1600,
      height: 725,
      objectPosition: 'center',
    },
    character: {
      src: '/work-images-videos/3d-printing-6.jpeg',
      alt: '3D printed character figure showing color printing precision',
      width: 720,
      height: 1280,
      objectPosition: 'center',
    },
  },
  intro: {
    src: '/illustrations/who-we-are.jpg',
    alt: 'Product development workflow from concept sketches to 3D scanning, CAD processing and the final result',
    width: 900,
    height: 506,
    objectPosition: 'center',
  },
  hero: {
    // Using engineering design as hero background
    main: {
      src: '/services-images/engineering-design.png',
      alt: 'Advanced engineering and 3D technology solutions',
      width: 1540,
      height: 866,
      objectPosition: 'center',
    },
  },
  videos: {
    printing1: '/work-images-videos/3d-printing-1.mp4',
    printing2: '/work-images-videos/3d-printing-2.mp4',
    printing3: '/work-images-videos/3d-printing-3.mp4',
  },
} as const

export type Images = typeof images
