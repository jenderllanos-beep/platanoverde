export interface Testimonial {
  id: number;
  name: string;
  role: string;
  location: string;
  quote: string;
  rating: number;
  avatarUrl?: string;
}

export interface FAQItem {
  id: number;
  question: string;
  answer: string;
}

export interface BenefitItem {
  id: number;
  title: string;
  description: string;
  iconName: string;
}

export interface BonusItem {
  id: number;
  title: string;
  description: string;
  badge: string;
}
