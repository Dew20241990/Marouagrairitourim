
import React from 'react';

export type Language = 'en' | 'fr' | 'ar';
export type UserRole = 'client' | 'agent' | 'admin' | 'finance';
export type VisaStatus = 'draft' | 'submitted' | 'review' | 'approved' | 'rejected';
export type Currency = 'DZD' | 'EUR' | 'USD';

export interface Translation {
  // Navigation & Brand
  brandName: string;
  brandTagline: string;
  home: string;
  about: string;
  packages: string;
  umrah: string;
  visa: string;
  customTrip: string;
  blog: string;
  faq: string;
  contact: string;
  dashboard: string;

  // Hero & CTA
  heroTitle: string;
  heroSub: string;
  exploreBtn: string;
  bookNow: string;
  learnMore: string;
  trackOrder: string;

  // Features
  visaPortalTitle: string;
  visaPortalSub: string;
  smartPlannerTitle: string;
  smartPlannerSub: string;
  umrahHajjTitle: string;
  umrahHajjSub: string;

  // Forms & UI
  fullName: string;
  email: string;
  phone: string;
  message: string;
  submit: string;
  searchPlaceholder: string;
  viewDetails: string;
  successMessage: string;
  
  // Fintech
  totalAmount: string;
  paymentSecure: string;
  currencyLabel: string;
}

export interface Package {
  id: string;
  title: string;
  location: string;
  price: string;
  currency: Currency;
  duration: string;
  type: 'local' | 'international' | 'umrah';
  image: string;
  featured: boolean;
  description?: string;
}

export interface VisaApplication {
  id: string;
  country: string;
  status: VisaStatus;
  type: 'tourist' | 'business' | 'spiritual';
  updatedAt: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  image: string;
  category: string;
}
