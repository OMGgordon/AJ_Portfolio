// Sanity CMS Document Types

export interface Project {
  _id?: string;
  title: string;
  slug: string;
  category: "Branding" | "Packaging" | "Motion" | "Marketing" | "Publication";
  thumbnail: string;
  coverImage: string;
  gallery?: string[];
  description: string;
  featured: boolean;
  year: number;
  caseStudy?: {
    challenge?: string;
    research?: string;
    solution?: string;
    outcome?: string;
  };
}

export interface Service {
  _id?: string;
  title: string;
  description: string;
  icon: string;
  deliverables?: string[];
}

export interface Testimonial {
  _id?: string;
  name: string;
  company: string;
  quote: string;
  image?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  company?: string;
  projectType?: string;
  budget?: string;
  message: string;
}
