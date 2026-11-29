// The Offbeat Himalayas Resort Data
// This file contains curated data for The Offbeat Himalayas luxury eco-resort

export interface Activity {
  id: string;
  title: string;
  description: string;
  image: string;
  duration: string;
  difficulty: 'Easy' | 'Moderate' | 'Challenging';
  groupSize: string;
  rating: number;
  price: number;
  category: 'water' | 'land' | 'air' | 'nature' | 'trekking' | 'spiritual';
  link: string;
}

export interface Accommodation {
  id: string;
  title: string;
  description: string;
  price: number;
  capacity: number;
  size: string;
  bedType: string;
  image: string;
  views: string;
}

export interface Attraction {
  id: number;
  name: string;
  description: string;
  distance: string;
  image: string;
}

export interface SlideData {
  id: number;
  imageSrc: string;
  title: string;
  subtitle: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface TimelineItem {
  year: string;
  title: string;
  description: string;
}

// Hero Slides
export const heroSlides: SlideData[] = [
  {
    id: 1,
    imageSrc: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1920&q=80',
    title: 'Majestic Himalayan Peaks',
    subtitle: 'Discover the breathtaking beauty of The Offbeat Himalayas with pristine snow-capped mountains and serene valleys'
  },
  {
    id: 2,
    imageSrc: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1920&q=80',
    title: 'Sacred Temples & Monasteries',
    subtitle: 'Experience spiritual journeys through ancient monasteries and temples nestled in the mountains'
  },
  {
    id: 3,
    imageSrc: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1920&q=80',
    title: 'Adventure Trekking',
    subtitle: 'Embark on thrilling treks through pristine trails with stunning panoramic views'
  },
  {
    id: 4,
    imageSrc: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=1920&q=80',
    title: 'Crystal Clear Lakes',
    subtitle: 'Witness the mesmerizing beauty of high-altitude lakes reflecting the mountain peaks'
  },
  {
    id: 5,
    imageSrc: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1920&q=80',
    title: 'Wildlife & Nature',
    subtitle: 'Explore diverse flora and fauna in the untouched wilderness around The Offbeat Himalayas'
  }
];

// Activities
export const activities: Activity[] = [
  {
    id: 'mountain-trekking',
    title: 'Mountain Trekking',
    description: 'Experience the thrill of trekking through pristine Himalayan trails with expert guides. Discover hidden valleys, alpine meadows, and breathtaking mountain vistas.',
    image: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=800&q=80',
    duration: '5-7 days',
    difficulty: 'Challenging',
    groupSize: '6-12 people',
    rating: 4.9,
    price: 150,
    category: 'trekking',
    link: '/activities#mountain-trekking'
  },
  {
    id: 'monastery-visits',
    title: 'Monastery & Temple Tours',
    description: 'Visit ancient Buddhist monasteries and Hindu temples, learn about local culture, and experience spiritual tranquility in the mountains.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80',
    duration: 'Half day',
    difficulty: 'Easy',
    groupSize: '4-15 people',
    rating: 4.8,
    price: 40,
    category: 'spiritual',
    link: '/activities#monastery-visits'
  },
  {
    id: 'river-rafting',
    title: 'River Rafting',
    description: 'Navigate through exciting rapids of Himalayan rivers with professional guides. Experience the thrill of white water rafting in pristine mountain waters.',
    image: 'https://images.unsplash.com/photo-1551524559-8af4e6624178?auto=format&fit=crop&w=800&q=80',
    duration: '2-3 hours',
    difficulty: 'Moderate',
    groupSize: '6-8 people',
    rating: 4.7,
    price: 50,
    category: 'water',
    link: '/activities#river-rafting'
  },
  {
    id: 'wildlife-safari',
    title: 'Wildlife Safari',
    description: 'Explore the rich biodiversity of Himalayan forests. Spot rare species like snow leopards, red pandas, and various bird species in their natural habitat.',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80',
    duration: '3-4 hours',
    difficulty: 'Easy',
    groupSize: '4-8 people',
    rating: 4.6,
    price: 45,
    category: 'nature',
    link: '/activities#wildlife-safari'
  },
  {
    id: 'paragliding',
    title: 'Paragliding',
    description: 'Soar above the mountains and valleys with breathtaking aerial views. Experience the freedom of flight with certified instructors.',
    image: 'https://images.unsplash.com/photo-1540979388789-6cee28a1cdc9?auto=format&fit=crop&w=800&q=80',
    duration: '1-2 hours',
    difficulty: 'Moderate',
    groupSize: '1-2 people',
    rating: 4.9,
    price: 80,
    category: 'air',
    link: '/activities#paragliding'
  },
  {
    id: 'camping',
    title: 'Mountain Camping',
    description: 'Experience the wilderness under the stars with guided camping. Enjoy bonfires, stargazing, and the sounds of nature in the mountains.',
    image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=800&q=80',
    duration: 'Overnight',
    difficulty: 'Moderate',
    groupSize: '8-20 people',
    rating: 4.8,
    price: 60,
    category: 'land',
    link: '/activities#camping'
  },
  {
    id: 'yoga-meditation',
    title: 'Yoga & Meditation Retreats',
    description: 'Rejuvenate your mind and body with yoga and meditation sessions in serene mountain settings. Connect with nature and find inner peace.',
    image: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&w=800&q=80',
    duration: '2-5 days',
    difficulty: 'Easy',
    groupSize: '10-25 people',
    rating: 4.7,
    price: 100,
    category: 'spiritual',
    link: '/activities#yoga-meditation'
  },
  {
    id: 'bird-watching',
    title: 'Bird Watching',
    description: 'The Himalayas are home to over 500 species of birds. Join our expert ornithologists for a guided bird watching experience.',
    image: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=800&q=80',
    duration: '3-4 hours',
    difficulty: 'Easy',
    groupSize: '4-10 people',
    rating: 4.5,
    price: 35,
    category: 'nature',
    link: '/activities#bird-watching'
  }
];

// Accommodations
export const accommodations: Accommodation[] = [
  {
    id: 'mountain-view-suite',
    title: 'Mountain View Suite',
    description: 'Luxurious suite with panoramic views of snow-capped peaks. Features modern amenities and traditional Himalayan decor for an unforgettable stay.',
    price: 120,
    capacity: 2,
    size: '650 sq ft',
    bedType: '1 King',
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?auto=format&fit=crop&w=800&q=80',
    views: 'Mountain View'
  },
  {
    id: 'valley-cottage',
    title: 'Valley Cottage',
    description: 'Cozy cottage nestled in a peaceful valley with stunning views. Perfect blend of comfort and nature for a serene mountain retreat.',
    price: 90,
    capacity: 2,
    size: '550 sq ft',
    bedType: '1 King',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=800&q=80',
    views: 'Valley View'
  },
  {
    id: 'alpine-lodge',
    title: 'Alpine Lodge',
    description: 'Traditional Himalayan lodge with modern comforts. Experience authentic mountain hospitality with breathtaking alpine views.',
    price: 75,
    capacity: 2,
    size: '500 sq ft',
    bedType: '1 Queen',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=800&q=80',
    views: 'Alpine View'
  },
  {
    id: 'forest-cabin',
    title: 'Forest Cabin',
    description: 'Rustic cabin surrounded by pine forests with essential amenities. Ideal for nature lovers seeking an authentic mountain experience.',
    price: 60,
    capacity: 2,
    size: '400 sq ft',
    bedType: '1 Queen',
    image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=800&q=80',
    views: 'Forest View'
  },
  {
    id: 'luxury-tent',
    title: 'Luxury Glamping Tent',
    description: 'Premium glamping experience with all modern amenities. Sleep under the stars while enjoying the comfort of a luxury hotel.',
    price: 85,
    capacity: 2,
    size: '450 sq ft',
    bedType: '1 King',
    image: 'https://images.unsplash.com/photo-1478131143081-80f7f84ca84d?auto=format&fit=crop&w=800&q=80',
    views: 'Mountain & Valley'
  },
  {
    id: 'family-villa',
    title: 'Family Villa',
    description: 'Spacious villa perfect for families with multiple bedrooms and a common area. Enjoy mountain views and comfortable family time together.',
    price: 150,
    capacity: 6,
    size: '1000 sq ft',
    bedType: '2 King + 2 Twin',
    image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80',
    views: 'Panoramic Mountain'
  }
];

// Nearby Attractions
export const attractions: Attraction[] = [
  {
    id: 1,
    name: 'Famous Monasteries',
    description: 'Visit ancient Buddhist monasteries with rich cultural heritage, stunning architecture, and peaceful meditation halls.',
    distance: '10-30 km',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    name: 'Sacred Lakes',
    description: 'Crystal clear high-altitude lakes surrounded by mountains, perfect for photography and spiritual reflection.',
    distance: '15-40 km',
    image: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    name: 'Mountain Passes',
    description: 'Historic mountain passes offering breathtaking views and challenging trekking routes for adventure enthusiasts.',
    distance: '20-50 km',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    name: 'Hot Springs',
    description: 'Natural hot springs with therapeutic properties, perfect for relaxation after a day of trekking and adventure.',
    distance: '25-60 km',
    image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=800&q=80'
  }
];

// Team Members
export const teamMembers: TeamMember[] = [
  {
    name: 'Tenzin Dorje',
    role: 'Founder & CEO',
    bio: 'With over 20 years of experience in mountain hospitality, Tenzin founded The Offbeat Himalayas with a vision to create authentic and sustainable luxury travel experiences.',
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'Pema Lhamo',
    role: 'Operations Director',
    bio: 'Pema ensures all our adventures run smoothly and safely, with extensive knowledge of mountain terrain and local culture.',
    image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'Karma Wangyal',
    role: 'Mountain Guide & Naturalist',
    bio: 'A certified mountaineer and naturalist with deep knowledge of Himalayan flora, fauna, and trekking routes.',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&q=80'
  },
  {
    name: 'Sonam Dolma',
    role: 'Cultural Coordinator',
    bio: 'Specializing in local traditions and spiritual practices, Sonam creates authentic cultural experiences for our guests.',
    image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80'
  }
];

// Timeline
export const timeline: TimelineItem[] = [
  {
    year: '2010',
    title: 'Our Beginning',
    description: 'The Offbeat Himalayas was founded with a small riverside retreat and a dream to share the magic of the mountains with the world.'
  },
  {
    year: '2014',
    title: 'Expansion',
    description: 'Added luxury accommodations and expanded our adventure activities to include trekking, paragliding, and spiritual retreats.'
  },
  {
    year: '2017',
    title: 'Conservation Partnership',
    description: 'Partnered with local conservation organizations to protect Himalayan wildlife and promote sustainable tourism.'
  },
  {
    year: '2020',
    title: 'Sustainability Award',
    description: 'Recognized with the National Tourism Award for sustainable ecotourism practices and community development.'
  },
  {
    year: '2024',
    title: 'Today',
    description: 'Now offering over 25 unique experiences and accommodations while remaining committed to sustainable and authentic Himalayan tourism.'
  }
];

// Contact Information
export const contactInfo = {
  location: 'The Offbeat Himalayas, Himachal Pradesh, India - 175001',
  phone: '+91 9876543210',
  phone2: '+91 9876543211',
  email: 'info@theoffbeathimalayas.com',
  whatsapp: '+919876543210',
  address: 'Main Street, Manali, Himachal Pradesh, India',
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3375.7155091746!2d77.1865!3d32.2432!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39048708163fd03f%3A0x8129a80ebe5076cd!2sManali%2C%20Himachal%20Pradesh!5e0!3m2!1sen!2sin!4v1234567890123!5m2!1sen!2sin'
};

// Site Information
export const siteInfo = {
  name: 'The Offbeat Himalayas',
  tagline: 'Where Untouched Wilderness Meets Pure Luxury',
  description: 'Experience the premier eco-luxury resort sanctuary at The Offbeat Himalayas with curated adventures, luxury accommodations, and authentic hospitality.',
  location: 'Himachal Pradesh, India',
  region: 'The Offbeat Himalayas'
};

