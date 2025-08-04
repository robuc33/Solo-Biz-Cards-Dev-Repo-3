export interface BusinessCard {
  id: string;
  name: string;
  title: string;
  company: string;
  email: string;
  phone: string;
  website?: string;
  linkedin?: string;
  twitter?: string;
  instagram?: string;
  facebook?: string;
  youtube?: string;
  tiktok?: string;
  snapchat?: string;
  whatsapp?: string;
  telegram?: string;
  address?: string;
  bio?: string;
  profileImage?: string;
  backgroundImage?: string;
  template: string;
  colors: {
    primary: string;
    secondary: string;
    accent: string;
    text: string;
    background: string;
  };
  customFields?: Array<{
    label: string;
    value: string;
    type: 'text' | 'url' | 'email' | 'phone';
  }>;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  viewCount?: number;
  clickCount?: number;
  shareCount?: number;
}

export interface ShareableCardData {
  card: BusinessCard;
  metadata: {
    title: string;
    description: string;
    image: string;
    url: string;
  };
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}
