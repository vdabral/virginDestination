import React from 'react';
import Link from 'next/link';
import { Users } from 'lucide-react';
import { cn } from '@/lib/utils';

export type Amenity = {
  icon: React.ReactNode;
  label: string;
};

export type RoomCardProps = {
  id?: string;
  image: string;
  title: string;
  description: string;
  price: number;
  capacity: number;
  amenities: Amenity[];
  specs?: string[];
  delay?: number;
};

export default function RoomCard({
  id,
  image,
  title,
  description,
  price,
  capacity,
  amenities,
  specs,
  delay = 0,
}: RoomCardProps) {
  return (
    <div
      className={cn(
        'group bg-card text-card-foreground rounded-2xl overflow-hidden shadow-md border border-border/50 transition-all duration-500 animate-slide-up hover:shadow-2xl hover:-translate-y-1.5 flex flex-col'
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="aspect-video relative overflow-hidden bg-gray-100 dark:bg-gray-800">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute top-3 right-3 sm:top-4 sm:right-4 bg-white/95 dark:bg-gray-900/95 backdrop-blur-sm px-3 py-1 sm:px-3.5 sm:py-1.5 rounded-full font-bold text-green-700 dark:text-green-400 shadow-md text-xs sm:text-sm">
          ₹{price.toLocaleString()}{' '}
          <span className="text-[10px] sm:text-[11px] font-normal text-muted-foreground">/ person / night</span>
        </div>
      </div>

      <div className="p-4 sm:p-6 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3 gap-1.5 sm:gap-2">
            <h3 className="text-lg sm:text-xl font-display font-semibold group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors">
              {title}
            </h3>
            <div className="flex items-center text-muted-foreground text-xs whitespace-nowrap bg-muted px-2.5 py-1 rounded-full shrink-0 self-start">
              <Users size={14} className="mr-1 text-green-600" />
              <span>Up to {capacity} guests</span>
            </div>
          </div>

          <p className="text-muted-foreground text-sm mb-5 line-clamp-2 leading-relaxed">
            {description}
          </p>

          {specs && specs.length > 0 && (
            <div className="mb-4 space-y-1">
              {specs.map((spec, index) => (
                <div key={index} className="text-xs text-muted-foreground">
                  {spec}
                </div>
              ))}
            </div>
          )}

          <div className="flex flex-wrap gap-2 mb-6">
            {amenities.map((amenity, index) => (
              <div
                key={index}
                className="flex items-center text-xs font-medium text-muted-foreground bg-muted/70 px-2.5 py-1 rounded-md"
              >
                <span className="mr-1.5 text-green-600">{amenity.icon}</span>
                {amenity.label}
              </div>
            ))}
          </div>
        </div>

        <Link
          href={`/booking?room=${encodeURIComponent(id || title)}`}
          className="block w-full py-3 text-center bg-green-700 hover:bg-green-800 text-white rounded-xl font-medium text-sm transition-all duration-300 hover:shadow-lg hover:shadow-green-700/20"
        >
          Book Now
        </Link>
      </div>
    </div>
  );
}
