# MechVision 3D - Engineering Solutions Website

A premium, immersive website for an advanced 3D technology and engineering solutions company. Built with Next.js 15, TypeScript, and Tailwind CSS.

## Features

- **Immersive Design**: Light-themed, sophisticated design with advanced animations
- **Four Core Services**: 3D Printing, 3D Scanning, Engineering Design, and Reverse Engineering
- **Responsive**: Fully responsive design optimized for all devices
- **Performance Optimized**: Next.js App Router with image optimization and lazy loading
- **Accessible**: WCAG-compliant with keyboard navigation and reduced-motion support
- **TypeScript**: Fully typed with strict TypeScript configuration
- **Clean Architecture**: SOLID principles with reusable components

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript 7
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Space Grotesk (display), Inter (body)

## Project Structure

```
├── app/                    # Next.js app router pages
│   ├── about/             # About page
│   ├── services/          # Services pages
│   │   ├── 3d-printing/
│   │   ├── 3d-scanning/
│   │   ├── engineering-design/
│   │   └── reverse-engineering/
│   ├── industries/        # Industries page
│   ├── portfolio/         # Portfolio page
│   ├── contact/           # Contact page
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Homepage
├── components/
│   ├── common/            # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── SectionHeading.tsx
│   │   └── ImageReveal.tsx
│   ├── home/              # Homepage sections
│   │   ├── Hero.tsx
│   │   ├── CompanyIntro.tsx
│   │   ├── ServicesOverview.tsx
│   │   ├── Workflow.tsx
│   │   ├── FeaturedProjects.tsx
│   │   ├── Industries.tsx
│   │   ├── WhyChooseUs.tsx
│   │   └── FinalCTA.tsx
│   └── layout/            # Layout components
│       ├── Container.tsx
│       ├── Section.tsx
│       ├── Header.tsx
│       └── Footer.tsx
├── config/                # Configuration files
│   ├── site.ts           # Site metadata
│   ├── navigation.ts     # Navigation structure
│   └── images.ts         # Image assets mapping
├── data/                  # Content data
│   ├── services.ts       # Services content
│   ├── industries.ts     # Industries content
│   └── projects.ts       # Portfolio projects
├── lib/                   # Utility functions
├── styles/                # Global styles
├── types/                 # TypeScript types
└── public/                # Static assets
    ├── services-images/
    └── work-images-videos/
```

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## Pages

### Homepage
- Hero section with immersive typography
- Company introduction
- Four services overview with editorial layout
- Engineering workflow visualization
- Featured projects
- Industries served
- Why choose us
- Final CTA

### Services Pages
Individual pages for each service:
- 3D Printing & Prototyping
- 3D Scanning & Digitisation
- Engineering Design & Development
- Reverse Engineering

### Additional Pages
- About - Company overview and capabilities
- Industries - Industry-specific solutions
- Portfolio - Project examples
- Contact - Contact form and information

## Design System

### Colors
- Primary Background: `#F7F8FA`
- Secondary Background: `#FFFFFF`
- Primary Text: `#15191F`
- Secondary Text: `#68717D`
- Accent Primary: `#2563EB`
- Accent Secondary: `#06B6D4`
- Dark Background: `#101820`
- Border: `#E5E7EB`

### Typography
- Display: Space Grotesk (headings)
- Body: Inter (content)
- Responsive sizing using `clamp()`

### Spacing
- Section padding: `clamp(4rem, 8vw, 8rem)`
- Small section padding: `clamp(3rem, 6vw, 6rem)`

## Image Assets

All images are stored in the `public` directory:
- `/services-images/` - Service hero images
- `/work-images-videos/` - Portfolio project images

Images are mapped in `config/images.ts` with proper metadata.

## Configuration

### Site Configuration
Edit `config/site.ts` to update:
- Company name
- Contact information
- Social media links
- Site metadata

### Navigation
Edit `config/navigation.ts` to modify menu structure.

### Content
Edit data files in the `data/` directory:
- `services.ts` - Service information
- `industries.ts` - Industry sectors
- `projects.ts` - Portfolio projects

## Contact Form

The contact form requires backend integration. The form submission handler is located in `app/contact/page.tsx`. 

To integrate:
1. Add your backend API endpoint
2. Update the `handleSubmit` function
3. Configure form validation and error handling

Example integration points:
- Email service (SendGrid, Mailgun)
- CRM (HubSpot, Salesforce)
- Custom API endpoint

## Performance Optimizations

- Next.js Image component for optimized images
- Lazy loading for heavy components
- Dynamic imports for code splitting
- Framer Motion animations with `viewport={{ once: true }}`
- Reduced motion support
- Font optimization with `next/font`

## Accessibility

- Semantic HTML structure
- ARIA labels where needed
- Keyboard navigation support
- Focus visible states
- Alt text for all images
- Sufficient color contrast
- Reduced motion preferences respected

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Deployment

### Vercel (Recommended)
```bash
vercel
```

### Other Platforms
The site can be deployed to any platform supporting Next.js:
- Netlify
- AWS Amplify
- Railway
- Docker

## Customization

### Adding New Services
1. Add service data to `data/services.ts`
2. Create a new page in `app/services/[slug]/`
3. Update navigation if needed

### Modifying Design
1. Update colors in `tailwind.config.ts`
2. Modify typography settings
3. Adjust spacing and layout

### Adding Components
Follow the existing component structure:
- Place in appropriate directory (`common`, `layout`, specific page)
- Use TypeScript interfaces
- Follow naming conventions
- Document props

## Notes

- Contact details are placeholders (marked with `[brackets]`)
- Replace logo placeholder with actual logo
- Add real company name and branding
- Configure analytics (Google Analytics, etc.)
- Set up SEO metadata per page
- Add sitemap and robots.txt for production

## License

Proprietary - All rights reserved

## Support

For questions or issues, please contact the development team.
