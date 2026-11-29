import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  console.log('Seeding database...')

  // 1. Admin User
  const hashedPassword = await bcrypt.hash('admin123', 10)
  const admin = await prisma.user.upsert({
    where: { email: 'admin@theoffbeathimalayas.com' },
    update: {},
    create: {
      email: 'admin@theoffbeathimalayas.com',
      name: 'Super Admin',
      password: hashedPassword,
    },
  })
  console.log('Admin user ready:', admin.email)

  // 2. Pages
  const pages = ['home', 'about', 'accommodations', 'activities', 'gallery', 'contact']
  const createdPages: Record<string, number> = {}

  for (const slug of pages) {
    const page = await prisma.page.upsert({
      where: { slug },
      update: {},
      create: { slug },
    })
    createdPages[slug] = page.id
  }
  console.log('Pages ready:', Object.keys(createdPages))

  // 3. Sections for 'home' page
  const homePageId = createdPages['home']
  const existingSections = await prisma.section.count({ where: { pageId: homePageId } })
  if (existingSections === 0) {
    await prisma.section.create({
      data: {
        pageId: homePageId,
        type: 'HERO',
        title: 'Main Home Hero',
        order: 1,
        isEnabled: true,
        content: {
          heading: 'Welcome to The Offbeat Himalayas',
          subheading: 'Experience raw untouched nature in the Himalayan foothills.',
          priceBanner: '₹1499 / day',
        },
        images: [
          {
            url: 'https://images.unsplash.com/photo-1542314831-c6a4d14effd5?auto=format&fit=crop&q=80',
            alt: 'The Offbeat Himalayas Vista',
          },
        ],
        ctaButtons: [
          { label: 'Book Now', href: '/booking', primary: true },
          { label: 'Explore Stays', href: '/accommodations', primary: false },
        ],
      },
    })

    await prisma.section.create({
      data: {
        pageId: homePageId,
        type: 'FEATURES',
        title: 'Why Choose Us',
        subtitle: 'Discover our unique values that make us the best choice for your getaway.',
        order: 2,
        isEnabled: true,
        content: {
          features: [
            {
              title: 'Eco-friendly',
              description: 'We preserve nature with strict zero-footprint eco-tourism policies.',
              icon: 'leaf',
            },
            {
              title: 'Safety First',
              description: 'Certified guides & top safety gear for all trekking and river activities.',
              icon: 'shield',
            },
            {
              title: 'Unmatched Hospitality',
              description: 'Authentic local cuisine and warm comfort nestled deep in the wilderness.',
              icon: 'sparkle',
            },
          ],
        },
      },
    })
    console.log('Home sections seeded.')
  }

  // 4. Accommodations
  const existingAccommodations = await prisma.accommodation.count()
  if (existingAccommodations === 0) {
    await prisma.accommodation.createMany({
      data: [
        {
          name: 'Riverside Luxury Tent',
          slug: 'riverside-luxury-tent',
          shortDescription: 'Spacious canvas tent right by the murmuring stream with private campfire deck.',
          images: [
            'https://images.unsplash.com/photo-1523987355523-c7b5b0dd90a7?auto=format&fit=crop&q=80',
          ],
          pricePerNight: 1499,
          amenities: ['Queen Bed', 'Attached Washroom', 'River View', 'Breakfast Included', 'Bonfire'],
          maxGuests: 2,
          isAvailable: true,
        },
        {
          name: 'Alpine Timber Cottage',
          slug: 'alpine-timber-cottage',
          shortDescription: 'Handcrafted wooden cottage offering 360-degree mountain valley vistas.',
          images: [
            'https://images.unsplash.com/photo-1587061949409-02df41d5e562?auto=format&fit=crop&q=80',
          ],
          pricePerNight: 3499,
          amenities: ['King Bed', 'Hot Water', 'Private Balcony', 'Room Service', 'Heater'],
          maxGuests: 4,
          isAvailable: true,
        },
      ],
    })
    console.log('Accommodations seeded.')
  }

  // 5. Activities
  const existingActivities = await prisma.activity.count()
  if (existingActivities === 0) {
    await prisma.activity.createMany({
      data: [
        {
          title: 'White Water Rafting',
          slug: 'white-water-rafting',
          description: 'Conquer rapid grade 3 & 4 rapids with our veteran river guides.',
          imageId: 'https://images.unsplash.com/photo-1534067140417-21fb90f3be8d?auto=format&fit=crop&q=80',
          difficulty: 'Moderate',
          duration: '2.5 Hours',
          priceFrom: 899,
        },
        {
          title: 'Sunset Ridge Trek',
          slug: 'sunset-ridge-trek',
          description: 'A gentle 4km trek to catch the golden hour casting over snow peaks.',
          imageId: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80',
          difficulty: 'Easy',
          duration: '3 Hours',
          priceFrom: 499,
        },
      ],
    })
    console.log('Activities seeded.')
  }

  // 6. Gallery Images
  const existingGallery = await prisma.galleryImage.count()
  if (existingGallery === 0) {
    await prisma.galleryImage.createMany({
      data: [
        {
          title: 'Misty Morning Camp',
          imageUrl: 'https://images.unsplash.com/photo-1510312305653-8ed496efae75?auto=format&fit=crop&q=80',
          category: 'Campsite',
          sortOrder: 1,
        },
        {
          title: 'Pine Forest Expedition',
          imageUrl: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&q=80',
          category: 'Trekking',
          sortOrder: 2,
        },
        {
          title: 'Starlit Evening Bonfire',
          imageUrl: 'https://images.unsplash.com/photo-1517824806704-9040b037703b?auto=format&fit=crop&q=80',
          category: 'Night Life',
          sortOrder: 3,
        },
      ],
    })
    console.log('Gallery seeded.')
  }

  // 7. Promo Codes
  const existingPromos = await prisma.promoCode.count()
  if (existingPromos === 0) {
    await prisma.promoCode.createMany({
      data: [
        {
          code: 'WELCOME10',
          title: '10% Welcome Discount',
          description: 'Get 10% off on your first booking with us.',
          discountType: 'PERCENT',
          discountValue: 10,
          minBookingAmount: 1000,
          validFrom: new Date('2025-01-01'),
          validTo: new Date('2030-12-31'),
          isActive: true,
        },
        {
          code: 'FLAT500',
          title: 'Flat ₹500 Off',
          description: 'Flat ₹500 off on any cottage booking.',
          discountType: 'FLAT',
          discountValue: 500,
          minBookingAmount: 2000,
          validFrom: new Date('2025-01-01'),
          validTo: new Date('2030-12-31'),
          isActive: true,
        },
      ],
    })
    console.log('Promo codes seeded.')
  }

  // 8. Site Settings
  await prisma.siteSettings.upsert({
    where: { id: 1 },
    update: {},
    create: {
      id: 1,
      brandName: 'The Offbeat Himalayas',
      tagline: 'Experience nature like never before',
      logoUrl: null,
      primaryPhone: '+91 98765 43210',
      secondaryPhone: '+91 98765 43211',
      whatsappNumber: '919876543210',
      whatsappDefaultMessage: 'Hello, I want to inquire about booking at The Offbeat Himalayas.',
      address: 'Near Himalayan Foothills, Uttarakhand, India',
      email: 'info@theoffbeathimalayas.com',
      theme: { primaryColor: '#2563eb', accentColor: '#10b981' },
      socialLinks: [
        { platform: 'instagram', url: 'https://instagram.com' },
        { platform: 'facebook', url: 'https://facebook.com' },
      ],
    },
  })
  console.log('Site settings seeded.')
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })

