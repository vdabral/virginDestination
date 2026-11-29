import React from 'react';
import Link from 'next/link';
import { Clock, Users, Star, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';

export type ActivityCardProps = {
  id: string;
  image: string;
  title: string;
  description: string;
  duration: string;
  difficulty: 'Easy' | 'Moderate' | 'Challenging' | string;
  groupSize: string;
  rating: number;
  price: number;
  delay?: number;
};

export default function ActivityCard({
  id,
  image,
  title,
  description,
  duration,
  difficulty,
  groupSize,
  rating,
  price,
  delay = 0,
}: ActivityCardProps) {
  const difficultyColor: Record<string, string> = {
    Easy: 'bg-green-500/10 text-green-700 dark:text-green-400 border-green-200 dark:border-green-800',
    Moderate: 'bg-yellow-500/10 text-yellow-700 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800',
    Challenging: 'bg-red-500/10 text-red-700 dark:text-red-400 border-red-200 dark:border-red-800',
  };

  return (
    <div
      id={id}
      className={cn(
        'group bg-card text-card-foreground rounded-2xl overflow-hidden shadow-sm border border-border/50 flex flex-col md:flex-row animate-slide-up',
        'transition-all duration-500 hover:shadow-xl hover:-translate-y-1'
      )}
      style={{ animationDelay: `${delay}ms` }}
    >
      <div className="md:w-2/5 lg:w-1/3 relative overflow-hidden bg-gray-100 dark:bg-gray-800 min-h-[240px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60 md:opacity-0 md:group-hover:opacity-40 transition-opacity duration-300" />
        <div
          className={cn(
            'absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold border backdrop-blur-md',
            difficultyColor[difficulty] || 'bg-gray-100 text-gray-800 border-gray-300'
          )}
        >
          {difficulty}
        </div>
      </div>

      <div className="p-4 sm:p-6 md:p-8 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex justify-between items-start mb-3 gap-2">
            <h3 className="text-xl sm:text-2xl font-display font-bold group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors">
              {title}
            </h3>
            <div className="flex items-center bg-muted px-2.5 py-1 rounded-md shrink-0">
              <Star size={14} className="text-yellow-500 mr-1 fill-yellow-500" />
              <span className="font-semibold text-sm">{rating.toFixed(1)}</span>
            </div>
          </div>

          <p className="text-muted-foreground mb-4 sm:mb-6 line-clamp-2 leading-relaxed text-xs sm:text-sm">
            {description}
          </p>

          <div className="flex flex-wrap gap-2 sm:gap-3 text-xs text-muted-foreground mb-4 sm:mb-6">
            <div className="flex items-center bg-muted/60 px-3 py-1.5 rounded-full border border-border/50">
              <Clock size={14} className="mr-2 text-green-600" />
              {duration}
            </div>
            <div className="flex items-center bg-muted/60 px-3 py-1.5 rounded-full border border-border/50">
              <Users size={14} className="mr-2 text-green-600" />
              {groupSize}
            </div>
          </div>
        </div>

        <div className="mt-auto pt-4 sm:pt-6 border-t border-border/50 flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="text-[10px] sm:text-[11px] text-muted-foreground uppercase tracking-wider block">
              Starting from
            </span>
            <div className="text-xl sm:text-2xl font-bold text-green-700 dark:text-green-400">
              ₹{price * 83}
            </div>
          </div>

          <Link
            href={`/booking?activity=${encodeURIComponent(id)}`}
            className="inline-flex items-center gap-2 px-5 py-2.5 sm:px-6 sm:py-2.5 bg-green-700 hover:bg-green-800 text-white rounded-xl font-medium text-xs sm:text-sm transition shadow-md hover:scale-105 min-h-[42px]"
          >
            <span>Book Now</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </div>
  );
}
