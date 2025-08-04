import { NextRequest, NextResponse } from 'next/server';
import { BusinessCard, ApiResponse } from '@/lib/types';

// Mock data storage - in a real app, this would be a database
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

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    
    if (!id) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'Card ID is required'
      }, { status: 400 });
    }

    const card = mockCards[id];
    
    if (!card) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'Card not found'
      }, { status: 404 });
    }

    if (!card.isActive) {
      return NextResponse.json<ApiResponse>({
        success: false,
        error: 'Card is not active'
      }, { status: 404 });
    }

    // Increment view count
    mockCards[id] = {
      ...card,
      viewCount: (card.viewCount || 0) + 1
    };

    return NextResponse.json<ApiResponse<BusinessCard>>({
      success: true,
      data: mockCards[id]
    });

  } catch (error) {
    console.error('Error fetching card:', error);
    return NextResponse.json<ApiResponse>({
      success: false,
      error: 'Internal server error'
    }, { status: 500 });
  }
}

export async function OPTIONS() {
  return new NextResponse(null, {
    status: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
      'Access-Control-Allow-Methods': 'GET, OPTIONS',
      'Access-Control-Allow-Headers': 'Content-Type, Authorization',
    },
  });
}
