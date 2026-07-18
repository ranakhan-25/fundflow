export interface CompanyForm {
  name: string;
  logo: string;
  banner: string;
  tagline: string;
  about: string;
  industry: string;
  founded: string;
  companySize: string;
  headquarters: string;
  email: string;
  phone: string;
  website: string;
  location: string;
  technologies: string[];
  socialLinks: {
    facebook: string;
    linkedin: string;
    github: string;
  };
}