export type Screen = 'home' | 'login' | 'blog' | 'admin';

export interface BlogPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  readTime: string;
  category: string;
  date: string;
  imageUrl: string;
  author: string;
  authorRole: string;
}

export interface WorkflowService {
  id: string;
  tabLabel: string;
  title: string;
  subtitle: string;
  impactScore: string;
  idealFor: string[];
  features: string[];
  visualFlow: {
    start: string;
    step2: string;
    action: string;
    outcome: string;
  };
  blurb: string;
}

export interface LeadSubmission {
  id: string;
  fullName: string;
  businessName: string;
  phoneNumber: string;
  email: string;
  biggestPainPoint: string;
  submittedAt: string;
  status: 'New' | 'Contacted' | 'Archived';
}

export interface ROIInput {
  weeklyHours: number;
  hourlyRate: number;
}

export interface ROIResult {
  weeklyHoursSaved: number;
  annualMoneySaved: number;
}

export interface ContactFormData {
  fullName: string;
  businessName: string;
  phoneNumber: string;
  email: string;
  biggestPainPoint: string;
}

export interface RegisterFormData {
  businessName: string;
  ownerName: string;
  email: string;
  password: string;
  businessType: 'Salon' | 'Tailor Shop' | 'Boutique' | 'Restaurant' | 'Medical/Dental' | 'Dry Cleaner' | 'Other';
}

export interface BusinessUser {
  businessName: string;
  ownerName: string;
  email: string;
  businessType: string;
  isLoggedIn: boolean;
  isAdmin?: boolean;
}

export interface WorkflowProject {
  id: string;
  title: string;
  description: string;
  platform: 'n8n' | 'Make' | 'Zapier' | 'Other';
  imageUrl: string;
  complexity: 'Beginner' | 'Medium' | 'Advanced';
  trigger: string;
  actions: string[];
  savingHours: string;
}

export interface CompanyContactInfo {
  address: string;
  email: string;
  location: string;
  phone: string;
}

export interface ChatMessage {
  id: string;
  sender: 'client' | 'admin';
  text: string;
  timestamp: string;
}

export interface AdminPresence {
  status: 'available' | 'away';
}



