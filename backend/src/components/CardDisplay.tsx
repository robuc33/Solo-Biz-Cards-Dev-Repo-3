'use client';

import { BusinessCard } from '@/lib/types';
import { Mail, Phone, Globe, MapPin, Linkedin, Twitter, Instagram, Facebook } from 'lucide-react';

interface CardDisplayProps {
  card: BusinessCard;
}

export default function CardDisplay({ card }: CardDisplayProps) {
  const handleContactClick = (type: string, value: string) => {
    let url = '';
    switch (type) {
      case 'email':
        url = `mailto:${value}`;
        break;
      case 'phone':
        url = `tel:${value}`;
        break;
      case 'website':
        url = value.startsWith('http') ? value : `https://${value}`;
        break;
      case 'linkedin':
        url = value;
        break;
      case 'twitter':
        url = value;
        break;
      case 'instagram':
        url = value;
        break;
      case 'facebook':
        url = value;
        break;
      default:
        url = value;
    }
    
    if (url) {
      window.open(url, '_blank');
    }
  };

  const getSocialIcon = (platform: string) => {
    switch (platform) {
      case 'linkedin':
        return <Linkedin className="w-5 h-5" />;
      case 'twitter':
        return <Twitter className="w-5 h-5" />;
      case 'instagram':
        return <Instagram className="w-5 h-5" />;
      case 'facebook':
        return <Facebook className="w-5 h-5" />;
      default:
        return <Globe className="w-5 h-5" />;
    }
  };

  return (
    <div className="max-w-md mx-auto bg-white rounded-2xl shadow-xl overflow-hidden">
      {/* Header with background */}
      <div 
        className="h-32 relative"
        style={{ backgroundColor: card.colors.primary }}
      >
        <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/20" />
      </div>

      {/* Profile section */}
      <div className="relative px-6 pb-6">
        {/* Profile image */}
        <div className="flex justify-center -mt-16 mb-4">
          <div className="w-24 h-24 rounded-full border-4 border-white shadow-lg overflow-hidden bg-gray-200">
            {card.profileImage ? (
              <img
                src={card.profileImage}
                alt={card.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                <span className="text-2xl font-bold">
                  {card.name.split(' ').map(n => n[0]).join('')}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Basic info */}
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900 mb-1">{card.name}</h1>
          <p className="text-lg text-gray-600 mb-1">{card.title}</p>
          <p className="text-md text-gray-500">{card.company}</p>
        </div>

        {/* Bio */}
        {card.bio && (
          <div className="mb-6">
            <p className="text-gray-700 text-center leading-relaxed">{card.bio}</p>
          </div>
        )}

        {/* Contact buttons */}
        <div className="space-y-3 mb-6">
          {card.email && (
            <button
              onClick={() => handleContactClick('email', card.email)}
              className="w-full flex items-center justify-center gap-3 bg-blue-50 hover:bg-blue-100 text-blue-700 py-3 px-4 rounded-lg transition-colors"
            >
              <Mail className="w-5 h-5" />
              <span>{card.email}</span>
            </button>
          )}

          {card.phone && (
            <button
              onClick={() => handleContactClick('phone', card.phone)}
              className="w-full flex items-center justify-center gap-3 bg-green-50 hover:bg-green-100 text-green-700 py-3 px-4 rounded-lg transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span>{card.phone}</span>
            </button>
          )}

          {card.website && (
            <button
              onClick={() => handleContactClick('website', card.website!)}
              className="w-full flex items-center justify-center gap-3 bg-purple-50 hover:bg-purple-100 text-purple-700 py-3 px-4 rounded-lg transition-colors"
            >
              <Globe className="w-5 h-5" />
              <span>Visit Website</span>
            </button>
          )}
        </div>

        {/* Social links */}
        <div className="flex justify-center gap-4 mb-6">
          {card.linkedin && (
            <button
              onClick={() => handleContactClick('linkedin', card.linkedin!)}
              className="p-3 bg-blue-600 hover:bg-blue-700 text-white rounded-full transition-colors"
            >
              {getSocialIcon('linkedin')}
            </button>
          )}

          {card.twitter && (
            <button
              onClick={() => handleContactClick('twitter', card.twitter!)}
              className="p-3 bg-sky-500 hover:bg-sky-600 text-white rounded-full transition-colors"
            >
              {getSocialIcon('twitter')}
            </button>
          )}

          {card.instagram && (
            <button
              onClick={() => handleContactClick('instagram', card.instagram!)}
              className="p-3 bg-pink-600 hover:bg-pink-700 text-white rounded-full transition-colors"
            >
              {getSocialIcon('instagram')}
            </button>
          )}

          {card.facebook && (
            <button
              onClick={() => handleContactClick('facebook', card.facebook!)}
              className="p-3 bg-blue-800 hover:bg-blue-900 text-white rounded-full transition-colors"
            >
              {getSocialIcon('facebook')}
            </button>
          )}
        </div>

        {/* Address */}
        {card.address && (
          <div className="flex items-center justify-center gap-2 text-gray-600">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">{card.address}</span>
          </div>
        )}

        {/* Save contact button */}
        <div className="mt-6">
          <button
            onClick={() => {
              // Generate vCard data
              const vcard = `BEGIN:VCARD
VERSION:3.0
FN:${card.name}
ORG:${card.company}
TITLE:${card.title}
EMAIL:${card.email}
TEL:${card.phone}
URL:${card.website || ''}
NOTE:${card.bio || ''}
END:VCARD`;

              const blob = new Blob([vcard], { type: 'text/vcard' });
              const url = window.URL.createObjectURL(blob);
              const a = document.createElement('a');
              a.href = url;
              a.download = `${card.name.replace(/\s+/g, '_')}.vcf`;
              a.click();
              window.URL.revokeObjectURL(url);
            }}
            className="w-full bg-gray-900 hover:bg-gray-800 text-white py-3 px-4 rounded-lg transition-colors font-medium"
          >
            Save Contact
          </button>
        </div>
      </div>
    </div>
  );
}
