# AJ Portfolio — Premium Graphic Design Portfolio

A modern, responsive, and award-quality portfolio website for Jennifer Aboagyewaa Addo (AJ), a premium graphic designer specializing in branding, packaging, motion graphics, and visual communication.

## Features

✨ **Modern Design**
- Premium aesthetic inspired by award-winning creative portfolios
- Responsive design optimized for all devices
- Smooth animations and micro-interactions
- Masonry/bento grid layouts
- Custom cursor interactions

🎨 **Brand Showcase**
- Featured projects section with hover effects
- Dynamic project filtering by category
- Detailed project pages with case studies
- Project gallery with lightbox functionality
- Related projects recommendations

⚡ **Performance**
- Next.js 16.2.7 with TypeScript
- Optimized images and lazy loading
- Lighthouse score target: 90+ in all categories
- Fast page transitions and smooth scrolling

📱 **Fully Responsive**
- Mobile-first design approach
- Touch-friendly navigation and interactions
- Optimized for all screen sizes
- Mobile hamburger menu

🔧 **Developer-Friendly**
- Shadcn UI components
- Tailwind CSS for styling
- Framer Motion for animations
- GSAP for advanced interactions
- Type-safe with TypeScript
- Easy-to-maintain component structure

🎯 **SEO Optimized**
- Meta tags and Open Graph
- XML sitemap generation
- robots.txt configuration
- Structured data markup
- SEO-friendly URLs

## Tech Stack

- **Framework**: Next.js 16.2.7
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn UI
- **Animations**: Framer Motion + GSAP
- **Forms**: React Hook Form + Zod
- **Icons**: Lucide React
- **CMS**: Sanity CMS (optional)
- **Database**: MongoDB (via Sanity)

## Placeholder Assets

This project comes with placeholder content for quick setup. Replace the following:

### Required Updates

1. **Contact Information** (`lib/placeholder-config.ts`)
   - Email address
   - WhatsApp number
   - Phone number

2. **Social Media Links** (`lib/placeholder-config.ts`)
   - Behance
   - Instagram
   - LinkedIn
   - Dribbble
   - Twitter/X

3. **Professional Headshot**
   - Add to `public/` directory
   - Update path in `lib/placeholder-config.ts`

4. **Projects**
   - Replace sample projects with actual work
   - Add project images to `public/projects/`
   - Update project descriptions and details

5. **About Content**
   - Update bio and professional description
   - Add personal story and design philosophy

6. **Google Drive Link** (optional)
   - Add link to portfolio projects folder

See [PLACEHOLDERS.md](./PLACEHOLDERS.md) for detailed instructions.

## Project Structure

```
aj-portfolio/
├── app/
│   ├── layout.tsx              # Root layout with fonts and metadata
│   ├── page.tsx                # Home page
│   ├── globals.css             # Global styles
│   ├── work/
│   │   ├── page.tsx            # All projects page
│   │   └── [slug]/
│   │       └── page.tsx        # Dynamic project detail page
│   ├── services/page.tsx       # Services page
│   ├── about/page.tsx          # About page
│   └── contact/page.tsx        # Contact page
├── components/
│   ├── Navigation.tsx          # Main navigation component
│   └── sections/
│       ├── Hero.tsx            # Hero section
│       ├── SelectedWork.tsx    # Selected work grid
│       ├── Services.tsx        # Services cards
│       ├── Process.tsx         # How it works section
│       ├── FeaturedProjects.tsx # Featured projects showcase
│       ├── AboutPreview.tsx    # About section preview
│       └── ContactCTA.tsx      # Contact call-to-action
├── lib/
│   ├── placeholder-config.ts   # Placeholder data configuration
│   └── types.ts                # TypeScript type definitions
├── public/                     # Static assets (images, favicon, etc.)
├── tailwind.config.ts          # Tailwind CSS configuration
├── next.config.ts              # Next.js configuration
├── tsconfig.json               # TypeScript configuration
├── postcss.config.js           # PostCSS configuration
├── package.json                # Dependencies and scripts
└── PLACEHOLDERS.md             # Placeholder asset guide
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm, yarn, pnpm, or bun

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd aj-portfolio
```

2. Install dependencies:
```bash
npm install
# or
yarn install
# or
pnpm install
```

3. Update placeholders:
   - Open `lib/placeholder-config.ts`
   - Replace all placeholder values with actual data
   - Add images to the `public/` directory

4. Run the development server:
```bash
npm run dev
# or
yarn dev
# or
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Development

### Building

```bash
npm run build
npm run start
```

### Linting

```bash
npm run lint
```

## Site Pages

### 🏠 Home (`/`)
- Hero section with CTA buttons
- Selected work showcase
- Services overview
- Process explanation
- Featured projects section
- About preview
- Contact call-to-action

### 🎨 Work (`/work`)
- All projects grid
- Filter by category (Branding, Packaging, Motion, Marketing, Publication)
- Project cards with hover effects
- Infinite scroll

### 📄 Project Detail (`/work/[slug]`)
- Full project showcase
- Project details (year, category, status)
- Image gallery
- Case study section
- Related projects

### 💼 Services (`/services`)
- Service cards (Branding, Packaging, Motion Graphics, Marketing, Publication)
- Deliverables for each service
- Service descriptions

### 👤 About (`/about`)
- Professional introduction
- Design philosophy
- Experience and skills
- Tools and software
- Call-to-action

### 📧 Contact (`/contact`)
- Contact form
- Contact information (email, WhatsApp, phone)
- Social media links
- Form submission handling

## Colors

### Primary Brand Colors
- **Primary Orange**: `#FA7921`
- **Secondary Orange**: `#FE9920`
- **Gold Accent**: `#B9A44C`
- **Green Accent**: `#566E3D`
- **Blue Accent**: `#0C4767`

### Neutral Palette
- **White**: `#FFFFFF`
- **Light Gray**: `#F8F8F8`
- **Medium Gray**: `#EFEFEF`
- **Dark Gray**: `#D9D9D9`
- **Black**: `#111111` / `#000000`

## Typography

- **Headings**: Space Grotesk (500–700 weight)
- **Body**: Inter (400–500 weight)

## Animations

### Framer Motion
- Fade-up animations
- Slide-up transitions
- Stagger reveals
- Page transitions

### GSAP
- Hero text animations
- Horizontal project scrolling
- Parallax effects
- Button magnetic interactions

### Interactions
- Custom cursor
- Hover effects on project cards
- Magnetic buttons
- Smooth scrolling (Lenis)

## SEO

All pages include:
- Meta titles and descriptions
- Open Graph images
- Canonical URLs
- Structured data markup

Generated files:
- `robots.txt`
- `sitemap.xml`

## Performance Targets

- **Lighthouse Performance**: > 90
- **Lighthouse Accessibility**: > 95
- **Lighthouse Best Practices**: > 95
- **Lighthouse SEO**: > 95

## Future Enhancements

- [ ] Sanity CMS integration for dynamic content
- [ ] Email service integration (Resend, SendGrid)
- [ ] Testimonials section
- [ ] Blog for design insights
- [ ] Case study builder with rich content
- [ ] Analytics dashboard
- [ ] Dark mode toggle
- [ ] Multi-language support

## Contributing

This is a portfolio project. For custom modifications, please update the configuration files and components as needed.

## Deployment

Deploy to Vercel (recommended):
```bash
npm install -g vercel
vercel
```

Or deploy to other platforms:
- Netlify
- GitHub Pages
- AWS
- DigitalOcean

## Support & Documentation

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Framer Motion Documentation](https://www.framer.com/motion/)
- [GSAP Documentation](https://gsap.com/docs/v3/)
- [Shadcn UI Documentation](https://ui.shadcn.com/)

## License

This project is for personal use by Jennifer Aboagyewaa Addo.

---

**Last Updated**: June 2026

For questions or updates, refer to [PLACEHOLDERS.md](./PLACEHOLDERS.md) for configuration instructions.
