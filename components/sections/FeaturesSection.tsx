interface Feature {
  icon: string;
  title: string;
  description: string;
}

interface FeaturesSectionProps {
  title: string;
  subtitle?: string;
  content?: {
    features?: Feature[];
  };
}

export default function FeaturesSection({ title, subtitle, content }: FeaturesSectionProps) {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'leaf':
        return '🌱';
      case 'shield':
        return '🛡️';
      case 'sparkle':
        return '✨';
      default:
        return '✦';
    }
  };

  return (
    <section className="py-24 bg-stone-50 border-b border-stone-200/70">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <span className="text-amber-700 font-bold text-xs uppercase tracking-widest">
            Himalayan Excellence
          </span>
          <h2 className="text-3xl md:text-5xl font-serif font-bold text-stone-900 tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="text-stone-600 text-sm md:text-base font-light leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {content?.features?.map((feature: Feature, idx: number) => (
            <div
              key={idx}
              className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-stone-200/80 flex flex-col justify-between group hover:-translate-y-1"
            >
              <div>
                <div className="w-14 h-14 bg-amber-500/10 border border-amber-500/20 text-amber-700 rounded-2xl flex items-center justify-center mb-6 text-2xl font-bold group-hover:scale-110 transition-transform">
                  {getIcon(feature.icon)}
                </div>
                <h3 className="text-xl font-bold text-stone-900 mb-2 font-serif group-hover:text-amber-700 transition">
                  {feature.title}
                </h3>
                <p className="text-stone-600 text-sm leading-relaxed font-light">
                  {feature.description}
                </p>
              </div>

              <div className="mt-6 pt-4 border-t border-stone-100 flex items-center text-xs font-bold text-amber-700 uppercase tracking-wider">
                <span>The Offbeat Standard 0{idx + 1}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
