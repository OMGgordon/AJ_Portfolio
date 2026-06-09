// PLACEHOLDER CONFIGURATION
// Replace these with actual data from Sanity CMS or your data source

export const PLACEHOLDER_CONFIG = {
  // Contact Information (Replace with actual details)
  contact: {
    email: "jennifer@example.com", // TODO: Replace with actual email
    whatsapp: "+1234567890", // TODO: Replace with actual WhatsApp number
    phone: "+1234567890", // TODO: Replace with actual phone
  },

  // Social Media Links (Replace with actual links)
  social: {
    behance: "https://behance.net", // TODO: Replace with actual Behance link
    instagram: "https://instagram.com", // TODO: Replace with actual Instagram link
    linkedin: "https://linkedin.com", // TODO: Replace with actual LinkedIn link
    dribbble: "https://dribbble.com", // TODO: Replace with actual Dribbble link
    twitter: "https://twitter.com", // TODO: Replace with actual Twitter link
  },

  // About Section (Replace with actual content)
  about: {
    name: "Jennifer Aboagyewaa Addo",
    shortName: "AJ",
    title: "Graphic Designer & Creative Director",
    bio: "Creating meaningful visual experiences through thoughtful design.",
    headshotUrl: "https://via.placeholder.com/400x500?text=Jennifer+Headshot", // TODO: Replace with actual headshot
    longBio: `With 5+ years of experience in graphic design, I specialize in creating 
    distinctive brand identities, stunning packaging designs, and dynamic motion graphics. 
    My work bridges the gap between strategy and creativity, delivering solutions that 
    not only look beautiful but also drive business results.`,
  },

  // Google Drive Link (Replace with actual link)
  googleDriveProjects:
    "https://drive.google.com/drive/folders/placeholder", // TODO: Replace with actual Google Drive link

  // Sample Projects (These are placeholders - will be replaced by Sanity CMS)
  sampleProjects: [
    {
      id: "1",
      title: "Brand Identity Project",
      slug: "brand-identity-project",
      category: "Branding",
      thumbnail: "https://via.placeholder.com/400x300?text=Project+1",
      coverImage: "https://via.placeholder.com/1200x600?text=Project+1+Cover",
      description: "A comprehensive brand identity project for a startup",
      year: 2024,
      featured: true,
    },
    {
      id: "2",
      title: "Packaging Design",
      slug: "packaging-design",
      category: "Packaging",
      thumbnail: "https://via.placeholder.com/400x300?text=Project+2",
      coverImage: "https://via.placeholder.com/1200x600?text=Project+2+Cover",
      description: "Premium packaging design for a consumer product",
      year: 2024,
      featured: true,
    },
    {
      id: "3",
      title: "Motion Graphics Reel",
      slug: "motion-graphics-reel",
      category: "Motion Graphics",
      thumbnail: "https://via.placeholder.com/400x300?text=Project+3",
      coverImage: "https://via.placeholder.com/1200x600?text=Project+3+Cover",
      description: "An animated brand story video",
      year: 2024,
      featured: false,
    },
    {
      id: "4",
      title: "Marketing Campaign",
      slug: "marketing-campaign",
      category: "Marketing",
      thumbnail: "https://via.placeholder.com/400x300?text=Project+4",
      coverImage: "https://via.placeholder.com/1200x600?text=Project+4+Cover",
      description: "Comprehensive marketing campaign design suite",
      year: 2023,
      featured: true,
    },
  ],

  // Services (Static but can be moved to CMS)
  services: [
    {
      id: "1",
      title: "Branding",
      description: "Logo systems, brand guidelines, identity design",
      icon: "Palette",
    },
    {
      id: "2",
      title: "Packaging Design",
      description: "Consumer product packaging and label design",
      icon: "Package",
    },
    {
      id: "3",
      title: "Motion Graphics",
      description: "Animated brand content and video design",
      icon: "Play",
    },
    {
      id: "4",
      title: "Marketing & Advertising",
      description: "Campaign creatives and promotional materials",
      icon: "Megaphone",
    },
    {
      id: "5",
      title: "Publication Design",
      description: "Magazines, reports, brochures, and layouts",
      icon: "FileText",
    },
  ],
};
