'use client';

import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Leaf,
  Shield,
  Award,
  Users,
  Heart,
  BookOpen,
  Map,
  Mountain,
  MapPinIcon,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { teamMembers, timeline, contactInfo, siteInfo } from '@/lib/northernHimalayas';

export default function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero Section */}
      <section className="relative h-[70vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80')",
            filter: 'brightness(0.7)',
          }}
        >
          <div className="absolute inset-0 bg-black/30 backdrop-blur-[1px]" />
        </div>

        <div className="relative z-10 container mx-auto text-center px-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6 animate-fade-in">
            <Mountain size={14} className="text-yellow-400" />
            <span className="text-xs md:text-sm font-medium tracking-wider uppercase text-white">
              Since 2010
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6 text-white animate-slide-up tracking-tight text-shadow-lg">
            Our Story
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto text-white/90 animate-slide-up font-light leading-relaxed">
            Discover the journey of {siteInfo.name}, from a humble guesthouse to the premier
            Himalayan sanctuary for travelers seeking authenticity and luxury.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-background to-transparent z-10" />
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-background border-b border-border/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { label: 'Years of Excellence', value: '15+' },
              { label: 'Happy Guests', value: '10k+' },
              { label: 'Unique Adventures', value: '25+' },
              { label: 'Awards Won', value: '12' },
            ].map((stat, index) => (
              <div key={index} className="text-center animate-slide-up">
                <p className="text-4xl md:text-5xl font-display font-bold text-green-700 dark:text-green-500 mb-2">
                  {stat.value}
                </p>
                <p className="text-sm md:text-base text-muted-foreground uppercase tracking-wider">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <div className="relative animate-slide-up group">
            <div className="absolute -inset-4 bg-gradient-to-r from-green-600/20 to-blue-500/20 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=800&q=80"
                alt="Himalayan Landscape"
                className="w-full h-[600px] object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute bottom-0 left-0 w-full p-8 bg-gradient-to-t from-black/80 to-transparent text-white">
                <p className="font-display text-2xl font-bold mb-2">Preserving Nature</p>
                <p className="text-white/80">
                  Our commitment to the environment is at the heart of everything we do.
                </p>
              </div>
            </div>
          </div>

          <div className="animate-slide-up space-y-8">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-foreground">
                Our Mission & Vision
              </h2>
              <p className="text-muted-foreground text-lg leading-relaxed mb-8">
                At {siteInfo.name}, we&apos;re on a mission to create transformative experiences that
                connect people with nature while preserving the pristine beauty of the Himalayas for
                generations to come.
              </p>
            </div>

            <div className="grid gap-6">
              <div className="bg-card p-6 rounded-xl border border-border hover:shadow-lg transition-all duration-300 group">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400 group-hover:bg-green-700 group-hover:text-white transition-colors">
                    <Heart size={24} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold mb-2">Our Mission</h3>
                    <p className="text-muted-foreground">
                      To provide unforgettable, sustainable adventure experiences that educate and
                      inspire a deep appreciation for nature&apos;s wonders.
                    </p>
                  </div>
                </div>
              </div>

              <div className="bg-card p-6 rounded-xl border border-border hover:shadow-lg transition-all duration-300 group">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-full bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400 group-hover:bg-green-700 group-hover:text-white transition-colors">
                    <BookOpen size={24} />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-semibold mb-2">Our Vision</h3>
                    <p className="text-muted-foreground">
                      To be recognized globally as a model for responsible ecotourism that benefits
                      local communities and natural ecosystems.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-slide-up">
            <span className="text-green-700 dark:text-green-500 font-medium tracking-wider uppercase text-sm mb-2 block">
              What We Stand For
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-foreground">
              Our Core Values
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              The guiding principles that define everything we do at {siteInfo.name}.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: <Leaf className="w-8 h-8" />,
                title: 'Sustainability',
                description:
                  'Minimize our ecological footprint while maximizing positive impact on local ecosystems.',
                delay: 0,
              },
              {
                icon: <Shield className="w-8 h-8" />,
                title: 'Safety',
                description:
                  'Rigorous safety standards and certified guides for all adventure activities.',
                delay: 100,
              },
              {
                icon: <Users className="w-8 h-8" />,
                title: 'Community',
                description:
                  'Supporting local communities through employment and cultural preservation.',
                delay: 200,
              },
              {
                icon: <Award className="w-8 h-8" />,
                title: 'Excellence',
                description:
                  'Commitment to exceptional experiences and continuous improvement.',
                delay: 300,
              },
            ].map((value, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-xl text-center shadow-sm border border-border/50 animate-slide-up hover:-translate-y-2 hover:shadow-xl transition-all duration-300 group"
                style={{ animationDelay: `${value.delay}ms` }}
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400 mb-6 transition-transform duration-300 group-hover:scale-110 group-hover:bg-green-700 group-hover:text-white">
                  {value.icon}
                </div>
                <h3 className="text-xl font-display font-semibold mb-3 text-foreground">
                  {value.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed text-sm">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 container mx-auto px-4">
        <div className="text-center mb-20 animate-slide-up">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-foreground">
            Our Journey
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            From humble beginnings to a recognized name in ecotourism.
          </p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* Continuous vertical timeline line connecting all milestones */}
          <div className="hidden md:block absolute left-1/2 top-24 bottom-24 w-1 bg-green-600 -translate-x-1/2 rounded-full z-0" />

          <div className="space-y-12">
            {timeline.map((item, index) => (
              <div
                key={index}
                className={cn(
                  'relative flex flex-col md:flex-row items-center gap-6 md:gap-8 animate-fade-in group',
                  index % 2 === 0 ? 'md:flex-row-reverse text-left md:text-right' : 'text-left'
                )}
              >
                {/* Spacer to balance the alternating layout */}
                <div className="hidden md:block md:w-1/2 w-full" />

                {/* Horizontal connector line linking spine to card */}
                <div
                  className={cn(
                    'hidden md:block absolute top-1/2 w-8 h-1 bg-green-600 transform -translate-y-1/2 z-0',
                    index % 2 === 0 ? 'right-1/2' : 'left-1/2'
                  )}
                />

                {/* Milestone Node Badge */}
                <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 rounded-full bg-white dark:bg-gray-900 border-4 border-green-600 text-green-700 items-center justify-center font-bold z-10 shadow-lg group-hover:scale-110 group-hover:bg-green-700 group-hover:text-white transition-all duration-300">
                  <span className="text-sm font-bold">{item.year.slice(2)}</span>
                </div>

                {/* Milestone Card */}
                <div
                  className={cn(
                    'w-full md:w-1/2 bg-card p-6 md:p-8 rounded-xl shadow-sm border border-border hover:shadow-md transition-all duration-300 hover:-translate-y-1',
                    index % 2 === 0 ? 'md:pr-12' : 'md:pl-12'
                  )}
                >
                  <div className="flex md:hidden items-center mb-3">
                    <div className="w-10 h-10 rounded-full bg-green-700 text-white flex items-center justify-center mr-3 font-bold text-sm shrink-0 shadow-sm">
                      {item.year}
                    </div>
                    <span className="font-display font-bold text-lg text-foreground">
                      {item.title}
                    </span>
                  </div>
                  <div>
                    <span className="font-display font-bold text-2xl hidden md:block mb-2 text-green-700 dark:text-green-500">
                      {item.year}
                    </span>
                    <h3 className="text-xl font-semibold mb-3 text-foreground hidden md:block">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed text-sm">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16 animate-slide-up">
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-foreground">
              Meet Our Team
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              The passionate individuals who make your adventures unforgettable.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div
                key={index}
                className="bg-card rounded-xl overflow-hidden shadow-sm border border-border animate-slide-up group hover:shadow-xl transition-all duration-300"
              >
                <div className="aspect-[3/4] overflow-hidden relative">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
                    <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                      <p className="font-medium text-xs">Connect</p>
                      <div className="flex gap-3 mt-2">
                        <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center hover:bg-white/40 cursor-pointer transition-colors">
                          <Users size={14} />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-display font-semibold text-foreground">
                    {member.name}
                  </h3>
                  <p className="text-green-700 dark:text-green-500 font-medium mb-3 text-sm uppercase tracking-wide">
                    {member.role}
                  </p>
                  <p className="text-muted-foreground text-sm leading-relaxed line-clamp-3">
                    {member.bio}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section */}
      <section className="py-20 container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="animate-slide-up">
            <span className="text-green-700 dark:text-green-500 font-medium tracking-wider uppercase text-sm mb-2 block">
              Find Us
            </span>
            <h2 className="text-3xl md:text-4xl font-display font-bold mb-6 text-foreground">
              Visit Us in Paradise
            </h2>
            <p className="text-muted-foreground text-lg mb-8 leading-relaxed">
              Nestled in majestic alpine surroundings, {siteInfo.name} offers the perfect
              backdrop for your mountain retreat with stunning views and pristine natural beauty.
            </p>

            <div className="space-y-6 mb-10">
              <div className="flex items-start group">
                <div className="mr-5 p-3 bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400 rounded-full group-hover:bg-green-700 group-hover:text-white transition-colors">
                  <MapPinIcon size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-foreground mb-1">Our Location</h3>
                  <p className="text-muted-foreground">{contactInfo.location}</p>
                </div>
              </div>

              <div className="flex items-start group">
                <div className="mr-5 p-3 bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400 rounded-full group-hover:bg-green-700 group-hover:text-white transition-colors">
                  <Map size={24} />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-foreground mb-1">Getting Here</h3>
                  <p className="text-muted-foreground">
                    Easily accessible from major cities. 2 hours from Chandigarh, 6 hours from
                    Delhi, and well-connected by road and air.
                  </p>
                </div>
              </div>
            </div>

            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-700 hover:bg-green-800 text-white font-medium rounded-lg shadow-md transition"
            >
              <span>Get Directions</span>
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="animate-slide-up">
            <div className="rounded-2xl overflow-hidden shadow-2xl border-4 border-white dark:border-slate-800 rotate-0 md:rotate-2 hover:rotate-0 transition-transform duration-500">
              <iframe
                src={contactInfo.mapEmbed}
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                title={`${siteInfo.name} Location`}
                className="w-full grayscale hover:grayscale-0 transition-all duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-green-800 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1920&q=80')] bg-cover bg-center opacity-10 mix-blend-overlay" />
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-black/20 to-transparent" />

        <div className="container mx-auto relative z-10 px-4 text-center">
          <div className="max-w-3xl mx-auto animate-fade-in">
            <Sparkles className="w-12 h-12 mx-auto mb-6 text-yellow-300 opacity-80" />
            <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 tracking-tight">
              Ready to Experience The Offbeat Himalayas?
            </h2>
            <p className="text-xl mb-10 text-white/90 font-light">
              Book your stay now and discover the magic of The Offbeat Himalayas with us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/accommodations"
                className="w-full sm:w-auto text-lg h-14 px-8 font-bold bg-white text-green-800 hover:bg-gray-100 rounded-lg flex items-center justify-center transition shadow-lg"
              >
                View Accommodations
              </Link>
              <Link
                href="/booking"
                className="w-full sm:w-auto text-lg h-14 px-8 font-medium bg-transparent border-2 border-white text-white hover:bg-white/10 rounded-lg flex items-center justify-center transition"
              >
                Book Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
