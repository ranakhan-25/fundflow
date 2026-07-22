export interface CompanyForm {
  name: string;
  logo: string;
  banner: string;
  tagline: string;
  category: string;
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
  ownerId: string;
 
}

export interface Company {
  _id: string;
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
  socialLinks?: {
    facebook?: string;
    linkedin?: string;
    github?: string;
  };

  ownerId: string;
  ownerName: string;
  ownerEmail: string;
  role: string;
}

export type UserProfile = {
  _id: string;
  name: string;
  email: string;
  emailVerified: boolean;
  image?: string;
  role?: string;
  phone?: string;
  bio?: string;
  credits?: number;
  createdAt: string | Date;
  updatedAt: string | Date;
};


export interface cardCompany {
  _id?: string;
  name: string;
  logo: string;
  banner: string;
  tagline: string;
  about: string;
  category: string;
  industry: string;
  founded: string;
  companySize: string;
  headquarters: string;
  email: string;
  phone?: string;
  website: string;
  location: string;
  technologies: string[];
  socialLinks: {
  facebook: string;
  linkedin: string;
  github: string;};
  ownerName: string;
  ownerEmail: string;
  role: string;

  createdAt?: Date;
  updatedAt?: Date;
}