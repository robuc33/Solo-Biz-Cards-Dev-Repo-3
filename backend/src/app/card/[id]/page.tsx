import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { BusinessCard } from '@/lib/types';
import CardDisplay from '@/components/CardDisplay';

// Mock data - same as API
const mockCards: Record<string, BusinessCard> = {
  '1': {
    id: '1',
    name: 'John Doe',
    title: 'Software Engineer',
    company: 'Tech Corp',
    email: 'john.doe@techcorp.com',
    phone: '+1 (555) 123-4567',
    website: 'https://johndoe.dev',
    linkedin: 'https://linkedin.com/in/johndoe',
    twitter: 'https://twitter.com/johndoe',
    address: '123 Tech Street, San Francisco, CA 94105',
    bio: 'Passionate software engineer with 5+ years of experience in full-stack development.',
    profileImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face',
    template: 'modern',
    colors: {
      primary: '#3b82f6',
      secondary: '#1e40af',
      accent: '#60a5fa',
      text: '#1f2937',
      background: '#ffffff'
    },
    isActive: true,
    createdAt: '2024-01-01T00:00:00Z',
    updatedAt: '2024-01-01T00:00:00Z',
    viewCount: 150,
    clickCount: 45,
    shareCount: 12
  },
  '2': {
    id: '2',
    name: 'Jane Smith',
    title: 'Marketing Director',
    company: 'Creative Agency',
    email: 'jane.smith@creative.com',
    phone: '+1 (555) 987-6543',
    website: 'https://janesmith.marketing',
    linkedin: 'https://linkedin.com/in/janesmith',
    instagram: 'https://instagram.com/janesmith',
    address: '456 Creative Ave, New York, NY 10001',
    bio: 'Creative marketing professional helping brands tell their stories.',
    profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=400&h=400&fit=crop&crop=face',
    template: 'creative',
    colors: {
      primary: '#ec4899',
      secondary: '#be185d',
      accent: '#f472b6',
      text: '#1f2937',
      background: '#ffffff'
    },
    isActive: true,
    createdAt: '2024-01-02T00:00:00Z',
    updatedAt: '2024-01-02T00:00:00Z',
    viewCount: 89,
    clickCount: 23,
    shareCount: 8
  }
};

async function getCard(id: string): Promise<BusinessCard | null> {
  const card = mockCards[id];
  return card && card.isActive ? card : null;
}

export async function generateMetadata(
  { params }: { params: Promise<{ id: string }> }
): Promise<Metadata> {
  const { id } = await params;
  const card = await getCard(id);

  if (!card) {
    return {
      title: 'Card Not Found',
      description: 'The requested business card could not be found.',
    };
  }

  const title = `${card.name} - ${card.title}`;
  const description = card.bio || `${card.title} at ${card.company}. Connect with ${card.name} through their digital business card.`;
  const imageUrl = card.profileImage || '/default-card-image.jpg';

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: `${card.name}'s Business Card`,
        },
      ],
      type: 'profile',
      siteName: 'Digital Business Cards',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
    other: {
      'og:profile:first_name': card.name.split(' ')[0],
      'og:profile:last_name': card.name.split(' ').slice(1).join(' '),
      'og:profile:username': card.name.toLowerCase().replace(/\s+/g, ''),
    },
  };
}

export default async function CardPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const card = await getCard(id);

  if (!card) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <CardDisplay card={card} />
    </div>
  );
}

export async function generateStaticParams() {
  // In a real app, you'd fetch all card IDs from your database
  return Object.keys(mockCards).map((id) => ({
    id,
  }));
}
