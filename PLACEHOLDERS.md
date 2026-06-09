# AJ Portfolio — Placeholder Assets Configuration

## Quick Start

This file contains all placeholder assets and configuration. Replace the values with actual data:

### 1. Update Contact Information
```typescript
// lib/placeholder-config.ts
contact: {
  email: "your-email@example.com",
  whatsapp: "+1234567890",
  phone: "+1234567890",
}
```

### 2. Update Social Media Links
```typescript
social: {
  behance: "https://behance.net/yourprofile",
  instagram: "https://instagram.com/yourprofile",
  linkedin: "https://linkedin.com/in/yourprofile",
  dribbble: "https://dribbble.com/yourprofile",
  twitter: "https://twitter.com/yourprofile",
}
```

### 3. Add Professional Headshot
Replace the placeholder URL in the About section:
```typescript
about: {
  headshotUrl: "path-to-your-headshot.jpg",
  // ... other fields
}
```

### 4. Update About Content
```typescript
about: {
  name: "Jennifer Aboagyewaa Addo",
  title: "Graphic Designer & Creative Director",
  bio: "Your professional bio here",
  longBio: "Detailed biography...",
}
```

### 5. Add Google Drive Link
```typescript
googleDriveProjects: "https://drive.google.com/drive/folders/YOUR_FOLDER_ID",
```

### 6. Replace Sample Projects
Add your actual projects to the `sampleProjects` array with real images and descriptions.

## File Structure

```
/
├── app/
│   ├── page.tsx (Home)
│   ├── work/
│   │   ├── page.tsx (All Projects)
│   │   └── [slug]/page.tsx (Project Detail)
│   ├── services/page.tsx
│   ├── about/page.tsx
│   └── contact/page.tsx
├── components/
│   ├── Navigation.tsx
│   └── sections/
│       ├── Hero.tsx
│       ├── SelectedWork.tsx
│       ├── Services.tsx
│       ├── Process.tsx
│       ├── FeaturedProjects.tsx
│       ├── AboutPreview.tsx
│       └── ContactCTA.tsx
├── lib/
│   ├── placeholder-config.ts ← UPDATE THIS FILE
│   └── types.ts
└── public/ (Add images here)
```

## Next Steps

1. **Update all placeholders** in `lib/placeholder-config.ts`
2. **Add images** to the `public/` directory
3. **Set up Sanity CMS** (optional, for dynamic content)
4. **Integrate email service** (for contact form)
5. **Deploy** to Vercel or your hosting platform

## Asset Locations

- **Placeholder Images**: Currently use placeholder.com URLs
- **Headshot**: Replace in `about.headshotUrl`
- **Project Images**: Replace in `sampleProjects` array
- **Google Drive**: Update in `googleDriveProjects`

## Notes

- Yellow alerts throughout the site indicate placeholder sections
- Form submission is functional but doesn't send emails yet
- WhatsApp links work but use placeholder numbers
- All social media links are placeholders
