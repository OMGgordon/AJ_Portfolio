<!-- Use this file to provide workspace-specific custom instructions to Copilot -->

# AJ Portfolio — Copilot Instructions

## Project Overview
This is a premium graphic design portfolio website for Jennifer Aboagyewaa Addo (AJ), built with Next.js 16.2.7, TypeScript, Tailwind CSS, Shadcn UI, Framer Motion, and GSAP.

## Key Guidelines

### Code Style
- Use TypeScript for all files
- Use functional components with hooks
- Follow React best practices
- Use component-based architecture
- Implement proper error handling

### Styling
- Use Tailwind CSS utility classes
- Follow the defined color system
- Use custom component classes from globals.css
- Maintain responsive design (mobile-first)
- Use Shadcn UI components for consistency

### Animations
- Use Framer Motion for smooth transitions and page animations
- Use GSAP for complex, timeline-based animations
- Keep animations subtle and professional
- Ensure animations don't impact performance
- Always test animations on slower devices

### Components
- Create reusable, single-responsibility components
- Use props for customization
- Document component interfaces with TypeScript
- Place section components in `/components/sections/`
- Keep components under 300 lines for readability

### Data Management
- Use `lib/placeholder-config.ts` for all configuration
- Define types in `lib/types.ts`
- Keep components as presentational layers
- Pass data via props, not hard-coded values

### Asset Management
- All placeholders must be replaceable
- Use image optimization (Next.js Image component)
- Store project images in `public/` directory
- Link to external URLs for Google Drive and social media

### Performance
- Optimize images with Next.js Image component
- Lazy load components with react-lazy
- Use Code Splitting where appropriate
- Monitor Lighthouse scores (target: 90+)
- Minimize bundle size

### SEO
- Add meta descriptions to all pages
- Use semantic HTML
- Add structured data markup
- Implement proper heading hierarchy
- Use alt text for all images

### Configuration Updates
When updating configuration:
1. Update `lib/placeholder-config.ts`
2. Update corresponding components if needed
3. Test on all pages affected
4. Verify placeholder alerts are visible during development
5. Remove alerts before deployment

## Current Status

**Completed:**
- ✅ Project structure and configuration
- ✅ Home page with all sections
- ✅ Work page with filtering
- ✅ Project detail pages
- ✅ Services page
- ✅ About page
- ✅ Contact page with form
- ✅ Navigation component
- ✅ Responsive design
- ✅ Animation system setup

**TODO - Next Steps:**
- [ ] Implement Sanity CMS integration
- [ ] Set up email service for contact form
- [ ] Add Google Drive integration
- [ ] Create project gallery/lightbox
- [ ] Implement testimonials section
- [ ] Add dark mode support
- [ ] Set up analytics
- [ ] Optimize for production
- [ ] Deploy to hosting platform

## Important Placeholders to Replace

1. **Contact Information** (`lib/placeholder-config.ts`)
   - Email: `jennifer@example.com`
   - WhatsApp: `+1234567890`
   - Phone: `+1234567890`

2. **Social Media Links** (`lib/placeholder-config.ts`)
   - All social profiles are placeholders

3. **Images**
   - Headshot: Replace in `about.headshotUrl`
   - Project images: Replace in `sampleProjects` array
   - All images use `https://via.placeholder.com`

4. **Google Drive Link** (`lib/placeholder-config.ts`)
   - `googleDriveProjects` is a placeholder

See [PLACEHOLDERS.md](./PLACEHOLDERS.md) for complete instructions.

## Commands

```bash
# Development
npm run dev                    # Start dev server on http://localhost:3000

# Build & Deploy
npm run build                  # Build for production
npm run start                  # Start production server

# Code Quality
npm run lint                   # Run ESLint

# Dependencies
npm install                    # Install all packages
```

## Design System

### Colors
- Primary: `#FA7921`
- Secondary: `#FE9920`
- Accent Gold: `#B9A44C`
- Accent Green: `#566E3D`
- Accent Blue: `#0C4767`

### Typography
- Headings: Space Grotesk (500–700)
- Body: Inter (400–500)

### Spacing
- Use Tailwind's default spacing scale
- Use `container-custom` class for consistent max-width

### Breakpoints
- Mobile: < 640px
- Tablet: 640px – 1024px
- Desktop: > 1024px

## File Organization

```
app/                    → Pages and layouts
components/             → React components
├── sections/           → Page sections
lib/                    → Utilities and config
├── placeholder-config.ts → ⚠️ UPDATE THIS
├── types.ts            → TypeScript types
public/                 → Static assets
```

## Notes for Development

1. **Always use the placeholder config** — Don't hard-code values
2. **Test responsively** — Use multiple device sizes
3. **Check animations** — Ensure smooth 60fps performance
4. **Validate forms** — Use Zod for schema validation
5. **Optimize images** — Use Next.js Image component
6. **Check SEO** — Verify meta tags on all pages
7. **Test accessibility** — Use keyboard navigation
8. **Monitor Lighthouse** — Keep scores above 90

## Common Tasks

### Adding a new page
1. Create file in `app/[page]/page.tsx`
2. Add to Navigation component
3. Add route to navigation links
4. Implement with placeholder data from config
5. Test responsiveness

### Adding a new project
1. Update `sampleProjects` in `lib/placeholder-config.ts`
2. Add project images to `public/projects/`
3. Update project thumbnail and coverImage URLs
4. Test project detail page

### Updating contact information
1. Edit `lib/placeholder-config.ts`
2. Update `contact` object
3. Test WhatsApp and email links
4. Remove yellow placeholder alerts once complete

### Implementing Sanity CMS
1. Set up Sanity project
2. Create document schemas
3. Update components to fetch from Sanity
4. Remove reliance on placeholder config
5. Test content updates

## Deployment Checklist

- [ ] Replace all placeholder images
- [ ] Update all contact information
- [ ] Update social media links
- [ ] Update about content
- [ ] Update projects with real work
- [ ] Test all forms and links
- [ ] Run Lighthouse audit (target 90+)
- [ ] Test on mobile devices
- [ ] Set up analytics
- [ ] Configure domain name
- [ ] Enable SSL/HTTPS
- [ ] Set up redirects and 301s
- [ ] Remove yellow placeholder alerts
- [ ] Deploy to production

---

**Last Updated**: June 2026
**Status**: Ready for Development
