import HeroSection from './HeroSection';
import FeaturesSection from './FeaturesSection';

interface HeroSectionData {
  type: 'HERO';
  isEnabled: boolean;
  content: {
    heading: string;
    subheading: string;
    priceBanner?: string;
  };
  images?: { url: string; alt?: string }[];
  ctaButtons?: { label: string; href: string; primary?: boolean }[];
}

interface FeaturesSectionData {
  type: 'FEATURES';
  isEnabled: boolean;
  title: string;
  subtitle?: string;
  content?: {
    features?: { icon: string; title: string; description: string }[];
  };
}

interface UnknownSection {
  type: string & {};
  isEnabled: boolean;
}

export type Section = HeroSectionData | FeaturesSectionData | UnknownSection;

export default function SectionRenderer({ section }: { section: Section }) {
  if (!section.isEnabled) return null;

  switch (section.type) {
    case 'HERO': {
      const hero = section as HeroSectionData;
      return <HeroSection content={hero.content} images={hero.images} ctaButtons={hero.ctaButtons} />;
    }
    case 'FEATURES': {
      const features = section as FeaturesSectionData;
      return <FeaturesSection title={features.title} subtitle={features.subtitle} content={features.content} />;
    }
    default:
      if (process.env.NODE_ENV !== 'production') {
        return (
          <div className="p-8 border-2 border-dashed border-red-300 bg-red-50 text-red-800 my-4 text-center">
            Unhandled Section Type: <strong>{section.type}</strong>
          </div>
        );
      }
      return null;
  }
}
