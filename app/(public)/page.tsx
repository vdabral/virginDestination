import SectionRenderer from '@/components/sections/SectionRenderer';
import prisma from '@/lib/prisma';

async function fetchHomePageData() {
  try {
    const page = await prisma.page.findUnique({
      where: { slug: 'home' },
      include: {
        sections: {
          orderBy: {
            order: 'asc'
          }
        }
      }
    });

    if (page && page.sections.length > 0) {
      return page;
    }

    // Fallback data if DB is empty
    if (process.env.NODE_ENV !== 'production') {
      return {
        slug: 'home',
        sections: [
          {
            id: 1,
            type: 'HERO',
            isEnabled: true,
            order: 1,
            content: {
              heading: "Welcome to Virgin Destination",
              subheading: "Experience nature like never before.",
              priceBanner: "₹1499 / day"
            },
            images: [
              { url: "https://images.unsplash.com/photo-1542314831-c6a4d14effd5?auto=format&fit=crop&q=80", alt: "Himalayas" }
            ],
            ctaButtons: [
              { label: "Book Now", href: "/booking", primary: true },
              { label: "View Offers", href: "/#offers", primary: false }
            ]
          },
          {
            id: 2,
            type: 'FEATURES',
            isEnabled: true,
            order: 2,
            title: "Why Choose Us",
            subtitle: "Discover our unique values that make us the best choice for your adventure.",
            content: {
              features: [
                {
                  title: "Eco-friendly",
                  description: "We preserve nature with strict zero-footprint policies.",
                  icon: "leaf"
                },
                {
                  title: "Safety First",
                  description: "Trained guides & safe equipment for all activities.",
                  icon: "shield"
                },
                {
                  title: "Unmatched Hospitality",
                  description: "Premium comfort nestled deep within the raw wilderness.",
                  icon: "sparkle"
                }
              ]
            }
          }
        ]
      };
    }

    return null;
  } catch (error) {
    console.error('Error fetching home page data from DB:', error);
    return null;
  }
}

export default async function HomePage() {
  const pageData = await fetchHomePageData();

  if (!pageData || !pageData.sections) {
    return (
      <div className="flex h-[50vh] items-center justify-center">
        <h1 className="text-2xl text-gray-500">Failed to load content. Please try again later.</h1>
      </div>
    );
  }

  return (
    <div>
      {pageData.sections.filter((s: any) => s.isEnabled).map((section: any) => (
        <SectionRenderer key={section.id} section={section} />
      ))}
    </div>
  );
}
