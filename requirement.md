# ROLE & EXPECTATIONS

Act as a world-class Creative Frontend Developer, Senior UI/UX Designer, 3D Web Experience Designer, and Software Architect.

Your task is to design and develop a premium, immersive, highly interactive website for an advanced 3D technology and engineering solutions company.

Think like an award-winning digital agency creating a website for a next-generation engineering and manufacturing brand.

Do not create a generic corporate website. Create a visually distinctive, sophisticated, immersive digital experience that communicates engineering precision, creativity, innovation, and technical excellence.

The website must be production-ready, responsive, maintainable, accessible, and optimised for performance.

---

# 1. PROJECT OBJECTIVE

The company provides four primary services:

1. 3D Printing & Prototyping
2. 3D Scanning & Digitisation
3. Engineering Design & Development
4. Reverse Engineering

The target audience includes BOTH:

B2B:
- Manufacturing companies
- Automotive companies
- Industrial machinery manufacturers
- Engineering companies
- Product manufacturers
- Tooling and fabrication companies

B2C:
- Individual inventors
- Product designers
- Startups
- Entrepreneurs
- Students and researchers
- Customers requiring custom 3D-printed components

The website should communicate value to both audiences without making the messaging confusing.

Primary business objectives:
- Generate qualified enquiries.
- Showcase technical capabilities.
- Build credibility and trust.
- Present services and applications clearly.
- Showcase actual projects and engineering work.
- Encourage quotation requests.

---

# 2. DESIGN PHILOSOPHY

VISUAL THEME: LIGHT

DESIGN STYLE: IMMERSIVE CREATIVE STUDIO

ANIMATION: IMMERSIVE / ADVANCED

The website must have a premium light-themed visual identity.

Visual inspiration:
- High-end creative technology websites.
- Premium product design studios.
- Advanced manufacturing companies.
- Digital engineering studios.
- Modern architecture and industrial design portfolios.

Use these characteristics:

- Clean white and warm off-white backgrounds.
- Sophisticated typography.
- Strong visual hierarchy.
- Large immersive images.
- Generous whitespace.
- Asymmetric grid layouts.
- Editorial-style section compositions.
- Subtle technical design details.
- Premium image transitions.
- Refined interactive elements.
- Carefully controlled accent colours.

Suggested colour palette:

Primary background: #F7F8FA
Secondary background: #FFFFFF
Primary text: #15191F
Secondary text: #68717D
Accent: #2563EB
Secondary accent: #06B6D4
Dark contrast sections: #101820
Borders: #E5E7EB

Use colours consistently through CSS variables or design tokens.

Do not use excessive gradients, glassmorphism, unnecessary rounded cards, or generic AI-generated website aesthetics.

The website should look art-directed and intentionally designed.

---

# 3. TYPOGRAPHY

Use a sophisticated modern typography combination.

Suggested:
- Space Grotesk for display headings.
- Inter for body content.
- Alternative: Manrope.

Typography requirements:
- Large expressive hero typography.
- Strong section headings.
- Carefully controlled line lengths.
- Consistent font weights.
- Excellent readability on mobile.
- Responsive typography using clamp().

Typography should be a major part of the visual identity.

---

# 4. IMMERSIVE HERO EXPERIENCE

The homepage hero is extremely important.

Create a memorable first impression.

Concept:

Large headline:

"Engineering the Physical World. Digitally."

Supporting text:

"From precision 3D scanning and intelligent engineering design to advanced prototyping and manufacturing, we transform ideas and physical components into engineered solutions."

Primary CTA:
Explore Our Services

Secondary CTA:
Start Your Project

Visual concept:
- A large, high-quality engineering or 3D component visual.
- Floating technical elements or subtle depth effects.
- Animated mesh or wireframe overlays where appropriate.
- Scroll-responsive transitions.
- Subtle 3D rotation or parallax.
- Carefully composed whitespace.
- A clean light background.

Consider using React Three Fiber / Three.js for a hero 3D experience if suitable 3D assets are available.

IMPORTANT:
Do not introduce an unnecessarily heavy 3D scene.
Create a performant experience with a graceful static-image fallback.
Lazy-load expensive 3D components.
Support mobile devices and reduced-motion preferences.

The hero must be visually impressive without compromising usability.

---

# 5. FOUR CORE SERVICES

These four services must form the main identity of the website.

Each service should have:
- A unique visual identity.
- Large relevant imagery.
- Short, compelling description.
- Subservice list.
- Relevant applications.
- A dedicated service detail page or section.
- A clear enquiry CTA.

## SERVICE 01: 3D PRINTING & PROTOTYPING

Headline:
"From Digital Concepts to Physical Reality."

Description:
Transform digital designs into physical components through advanced additive manufacturing and rapid prototyping.

Subservices:
- FDM 3D Printing
- SLA / Resin 3D Printing
- Functional Prototypes
- Custom Parts & Components
- Product Prototyping
- Low-Volume Manufacturing

Applications:
- Product development
- Functional testing
- Concept validation
- Custom component development
- Rapid prototyping

Visual direction:
Show actual 3D printers, printed engineering parts, prototypes, close-up textures, and complex geometries.

## SERVICE 02: 3D SCANNING & DIGITISATION

Headline:
"Capture Reality. Create Digital Precision."

Description:
Capture physical objects and transform them into accurate digital representations for inspection, design, and manufacturing applications.

Subservices:
- Industrial 3D Scanning
- Handheld 3D Scanning
- Complex Surface Scanning
- Large Object Scanning
- Scan Data Processing
- Scan-to-CAD Conversion

Applications:
- Component digitisation
- Existing part measurement
- Digital documentation
- Product development
- Inspection workflows

Visual direction:
Show handheld scanners, industrial components, scanning processes, point clouds, meshes, and digital representations.

## SERVICE 03: ENGINEERING DESIGN & DEVELOPMENT

Headline:
"Intelligent Design. Engineered to Perform."

Description:
Transform concepts, ideas, and requirements into practical engineering designs ready for development and manufacturing.

Subservices:
- 3D CAD Modelling
- Mechanical Design
- Product Design & Development
- Sheet Metal Design
- Machine & Fixture Design
- 2D Manufacturing Drawings
- Design for Manufacturing (DFM)

Applications:
- Product development
- Machine design
- Component design
- Manufacturing optimisation
- Design improvement

Visual direction:
Show detailed CAD models, mechanical assemblies, exploded views, technical drawings, and engineering workstations.

## SERVICE 04: REVERSE ENGINEERING

Headline:
"Understand. Recreate. Improve."

Description:
Recreate, analyse, and improve existing physical components using advanced scanning and engineering techniques.

Subservices:
- 3D Scan to CAD
- Legacy Component Recreation
- Parametric CAD Reconstruction
- Design Modification
- CAD Data Conversion
- Component Redesign

Applications:
- Obsolete component recreation
- Legacy part development
- Product improvement
- Design modification
- Manufacturing support

Visual direction:
Show a physical component transforming into a point cloud, then a mesh, then a parametric CAD model.

This transformation can be represented through a scroll animation or interactive visual.

Do not imply that every project follows the exact same technical workflow.

---

# 6. HOMEPAGE STRUCTURE

Create the homepage with the following sequence:

01. Navigation / Header
- Minimal premium navigation.
- Logo placeholder.
- Home, About, Services, Industries, Our Work, Contact.
- Prominent Request a Quote CTA.
- Smooth sticky header behaviour.
- Elegant mobile menu.

02. Hero Section
- Immersive typography.
- Large engineering visual.
- Subtle 3D interaction.
- Primary and secondary CTAs.
- Smooth transition into the next section.

03. Company Introduction
- Short introduction.
- Explain the company's integrated engineering capabilities.
- Use a large visual and editorial layout.

04. Services Overview
- Four visually distinct service cards or editorial panels.
- Large images.
- Animated hover states.
- Service numbers 01–04.
- Short descriptions.
- Explore Service links.

Do not make all cards visually identical.
Use a sophisticated editorial layout with alternating compositions.

05. Engineering Workflow
Headline:
"From Physical Reality to Engineered Possibilities."

Show a visual workflow:

Scan → Design → Engineer → Prototype

Use animated connectors, illustrations, or progressive scroll-based transitions.

06. Featured Projects
- Large image-led portfolio.
- Project category labels.
- Project titles and short descriptions.
- View Project interactions.
- Before/after presentation when relevant.

Use real project content only when provided.

07. Industries We Serve
- Automotive.
- Manufacturing.
- Industrial Machinery.
- Consumer Products.
- Aerospace & Defence.
- Medical Equipment.
- Electrical & Electronics.

08. Why Choose Us
- Integrated engineering capabilities.
- Digital precision.
- Flexible project engagement.
- Prototyping and development support.
- Technical problem-solving.

Do not invent numerical claims or certifications.

09. Final CTA
Headline:
"Have a Component, Concept or Challenge?"

Supporting copy:
"Let's turn your engineering requirements into practical solutions."

CTA:
Discuss Your Project.

10. Footer
- Company introduction.
- Quick navigation.
- Services.
- Contact information placeholders.
- Social media placeholders.
- Copyright.

---

# 7. ADDITIONAL WEBSITE PAGES

Build the following pages:

ABOUT:
- Company overview.
- Engineering approach.
- Capabilities.
- Mission and vision placeholders.
- Technology-driven approach.

SERVICES:
- Main services overview.
- Dedicated pages for all four services.
- Service descriptions.
- Capabilities and applications.
- Related project images.
- Related service links.
- Enquiry CTA.

INDUSTRIES:
- Dedicated industry sections.
- Industry-specific applications.
- Relevant visuals.

OUR WORK:
- Project gallery.
- Category filters.
- Individual project details.
- Image-led storytelling.
- Before-and-after comparisons where suitable.

CONTACT:
- Professional enquiry form.
- Name.
- Email.
- Phone.
- Company.
- Service required.
- Project description.
- Contact details placeholders.
- Clear submission feedback.

The form should have proper validation and a clearly documented integration point for a backend or form service.

Do not claim the form submits successfully unless an actual backend integration is implemented.

---

# 8. IMMERSIVE ANIMATION SYSTEM

Animation should be a key differentiator of this website.

Use Framer Motion for UI transitions and scroll animations.

Consider GSAP for complex scroll-driven storytelling only when necessary.

Implement:

A. Page Transitions
- Smooth page entry and exit.
- Subtle content transitions.

B. Scroll Animations
- Text reveal.
- Image reveal.
- Staggered content.
- Scroll-linked visual movement.
- Section transitions.

C. Interactive Service Sections
- Image scale on hover.
- Animated service numbers.
- Subtle background movement.
- Cursor-responsive interactions where appropriate.

D. 3D Experiences
- Interactive 3D object rotation.
- Model transitions.
- Wireframe-to-solid visual effects.
- Scroll-responsive object positioning.
- Point-cloud-to-CAD storytelling.

Use Three.js / React Three Fiber only where it adds meaningful value.

E. Micro Interactions
- Magnetic-style buttons where accessible.
- Animated arrows.
- Navigation indicators.
- Smooth hover states.
- Image mask transitions.

F. Loading Experience
- Lightweight branded loading transition only if justified.
- Avoid long artificial loading screens.

PERFORMANCE RULES:
- Do not animate everything.
- Prefer transform and opacity animations.
- Avoid excessive scroll event handlers.
- Use GPU-friendly effects.
- Lazy-load heavy components.
- Respect prefers-reduced-motion.
- Provide mobile fallbacks.
- Maintain smooth scrolling without hijacking normal browser behaviour.

---

# 9. IMAGE ASSET MANAGEMENT

I will provide actual images in a local directory.

IMAGE DIRECTORY:
[INSERT YOUR IMAGE DIRECTORY PATH HERE]

First inspect the directory recursively.

Identify:
- Image formats.
- Image dimensions.
- File sizes.
- Visual content.
- Best usage for each image.

Create a central image configuration file.

Suggested mapping:

src/config/images.ts

Map assets to:
- Hero.
- 3D Printing.
- 3D Scanning.
- Engineering Design.
- Reverse Engineering.
- Industries.
- Portfolio.
- About.

Requirements:
- Use supplied images wherever possible.
- Never invent image paths.
- Never assume filenames.
- Use meaningful alt text.
- Choose correct object-position.
- Use appropriate aspect ratios.
- Optimise image delivery.
- Avoid stretching images.
- Use responsive image loading.

If there are multiple images for a service, select the best hero image and use other images in supporting sections.

If images are missing, use clearly documented placeholders.

Do not use random stock imagery in place of actual supplied company assets.

---

# 10. TECHNICAL STACK

First inspect the repository.

If a project already exists, preserve its framework and established conventions unless there is a strong reason to change.

For a new project, prefer:

- Next.js App Router.
- React.
- TypeScript.
- Tailwind CSS.
- Framer Motion.
- GSAP when required for advanced timelines.
- Three.js / React Three Fiber for selected 3D experiences.
- Lucide React for icons.

Avoid installing all libraries automatically.
Choose dependencies based on actual requirements.

---

# 11. CODE ARCHITECTURE AND SOLID PRINCIPLES

This is a critical requirement.

Build a clean, scalable, reusable architecture.

Follow SOLID principles.

Single Responsibility:
Each component must have a clearly defined responsibility.

Open/Closed:
Extend components through configuration and composition rather than duplicating code.

Liskov Substitution:
Reusable components should maintain consistent contracts.

Interface Segregation:
Use focused TypeScript interfaces and component props.

Dependency Inversion:
Separate business content and configuration from UI presentation.

Code organisation:

src/
  app/
    layout.tsx
    page.tsx
    about/
    services/
      page.tsx
      3d-printing/
      3d-scanning/
      engineering-design/
      reverse-engineering/
    industries/
    portfolio/
    contact/

  components/
    layout/
    navigation/
    common/
    home/
    services/
    portfolio/
    animations/
    three/

  config/
    site.ts
    navigation.ts
    images.ts

  data/
    services.ts
    industries.ts
    projects.ts

  hooks/
  lib/
  types/
  styles/

Adapt the structure to avoid unnecessary files or abstraction.

Build reusable components such as:
- Header
- Footer
- Navigation
- Button
- Container
- SectionHeading
- ServiceCard
- ServiceGrid
- ProjectCard
- ImageReveal
- AnimatedText
- CTASection
- IndustryCard
- EnquiryForm

Keep content in configuration/data files wherever practical.

Use strict TypeScript.
Avoid any.
Avoid duplicated logic.
Avoid oversized components.
Use meaningful naming.
Avoid unnecessary global state.
Keep animations reusable.
Use semantic HTML.

---

# 12. RESPONSIVE DESIGN

The website must be carefully designed for:

- Large desktop.
- Standard desktop.
- Tablet.
- Mobile.

Do not simply shrink the desktop layout.

Create mobile-specific design adjustments.

Requirements:
- Responsive typography.
- Mobile-friendly navigation.
- Touch-friendly interactions.
- Proper image cropping.
- Responsive animation behaviour.
- No horizontal overflow.
- Accessible forms.
- Good reading experience.

---

# 13. SEO, ACCESSIBILITY AND PERFORMANCE

SEO:
- Page-specific metadata.
- Descriptive titles and meta descriptions.
- Open Graph metadata.
- Semantic HTML.
- Structured headings.
- Appropriate canonical URL configuration.
- Sitemap and robots configuration.

Accessibility:
- Keyboard navigation.
- Accessible menus.
- Proper form labels.
- Visible focus states.
- Image alt text.
- Sufficient contrast.
- Reduced-motion support.

Performance:
- Optimised images.
- Lazy loading.
- Dynamic imports for heavy 3D components.
- Minimise unnecessary JavaScript.
- Avoid layout shifts.
- Optimise fonts.
- Good Core Web Vitals.

---

# 14. CONTENT AND BRANDING RULES

Do not invent:
- Company name.
- Logo.
- Address.
- Phone number.
- Email.
- Certifications.
- Years of experience.
- Client names.
- Project statistics.
- Manufacturing capacities.
- Technical accuracy specifications.

Use clearly marked placeholders for missing company details.

Use professional, concise, benefit-driven copy.

Avoid repetitive generic marketing language.

The website should communicate engineering expertise without exaggerated claims.

---

# 15. DEVELOPMENT EXECUTION PLAN

Work in structured phases.

PHASE 1: REPOSITORY AUDIT
- Inspect the existing repository.
- Understand framework and dependencies.
- Inspect all available image assets.
- Identify existing conventions.
- Document findings.

PHASE 2: DESIGN SYSTEM
- Establish typography.
- Establish colours.
- Define spacing.
- Define reusable layouts.
- Establish button and interaction styles.
- Establish animation principles.

PHASE 3: SHARED ARCHITECTURE
- Implement navigation.
- Implement footer.
- Implement reusable components.
- Implement content configuration.
- Implement responsive container system.

PHASE 4: HOMEPAGE
- Hero.
- Company introduction.
- Services overview.
- Workflow.
- Projects.
- Industries.
- Why choose us.
- Final CTA.

PHASE 5: SERVICE PAGES
- Build all four service pages.
- Reuse shared layouts.
- Add service-specific visuals.
- Add enquiry CTAs.

PHASE 6: REMAINING PAGES
- About.
- Industries.
- Portfolio.
- Contact.

PHASE 7: ANIMATIONS
- Add motion design.
- Add scroll storytelling.
- Add selected 3D interactions.
- Implement responsive fallbacks.

PHASE 8: QUALITY ASSURANCE
- Run type checking.
- Run linting.
- Run production build.
- Fix all errors.
- Test responsiveness.
- Test navigation.
- Test forms.
- Test accessibility.
- Check image loading.
- Check performance.

---

# 16. EXPECTED QUALITY STANDARD

The final website should feel like a premium digital engineering brand.

Prioritise:
1. Visual quality.
2. User experience.
3. Clear service presentation.
4. Smooth and meaningful motion.
5. Performance.
6. Maintainable architecture.
7. Conversion-focused design.

Avoid:
- Generic template designs.
- Excessive card layouts.
- Unnecessary rounded containers.
- Random gradients.
- Excessive animation.
- Unnecessary 3D effects.
- Placeholder content presented as real.
- Non-functional buttons.
- Repeated layouts across every section.

The result must be distinctive, refined, immersive, and professionally engineered.

IMPORTANT:
Do not begin by generating the entire website in one giant component.

First inspect the repository and images. Then present:
1. Repository audit.
2. Image inventory and suggested mapping.
3. Proposed visual direction.
4. Component architecture.
5. Implementation plan.

After that, proceed with implementation in manageable phases, validating the project as you go.

Make thoughtful design decisions independently. Do not ask me to approve every small implementation detail.

The final result should be a fully working, production-quality website, not just a static mockup.