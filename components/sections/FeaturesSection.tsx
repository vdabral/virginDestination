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
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">{title}</h2>
          {subtitle && <p className="text-lg text-gray-600 max-w-2xl mx-auto">{subtitle}</p>}
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {content?.features?.map((feature: Feature, idx: number) => (
            <div 
              key={idx} 
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition duration-300 border border-gray-100"
            >
              <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-xl flex items-center justify-center mb-6 text-xl font-bold">
                {/* Fallback Icon Character based on first letter or specific mapping */}
                {feature.icon === 'leaf' ? '🌿' : feature.icon === 'shield' ? '🛡️' : '✨'}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
              <p className="text-gray-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
