'use client';

import React, { useState } from 'react';
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Send,
  MessageSquare,
  Map as MapIcon,
  ChevronDown,
  CheckCircle2,
} from 'lucide-react';
import { contactInfo } from '@/lib/northernHimalayas';
import { cn } from '@/lib/utils';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    e.currentTarget.reset();
    setTimeout(() => setSubmitted(false), 6000);
  };

  const faqs = [
    {
      question: 'How do I book an activity or room?',
      answer:
        "You can book activities and accommodations directly through our website's booking page, or reach our concierge team via phone, WhatsApp, or email. We recommend reserving at least 24-48 hours in advance.",
    },
    {
      question: "What's the best time to visit The Offbeat Himalayas?",
      answer:
        'The best time to visit is from March to June for crisp blossoms and river activities, and September to November for crystal clear mountain peaks. Winter months (December to February) are magical for snow lovers and cozy fireside retreats.',
    },
    {
      question: 'Do you offer transportation services?',
      answer:
        'Yes, we offer comfortable pickup and drop services from nearby railway stations and Chandigarh airport at a nominal charge. We also arrange chauffeur-driven 4x4 vehicles for local alpine tours.',
    },
    {
      question: 'Are there any age restrictions for activities?',
      answer:
        'Most activities have minimal age requirements for safety reasons. River rafting is generally for those 12 years and above, while nature trails and cultural monastery walks are suitable for all ages.',
    },
    {
      question: 'What is your cancellation policy?',
      answer:
        'We offer a 100% full refund for cancellations made at least 48 hours prior to the scheduled date. Cancellations within 24-48 hours receive a 50% refund or full rescheduling credit.',
    },
  ];

  return (
    <div className="bg-background font-sans text-foreground">
      {/* Hero Section */}
      <section className="relative h-[50vh] md:h-[60vh] w-full flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 hover:scale-105"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?q=80&w=1974&auto=format&fit=crop')",
          }}
        >
          <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]" />
        </div>

        <div className="container relative z-10 px-4 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6 animate-fade-in">
            <MessageSquare size={14} className="text-yellow-400" />
            <span className="text-xs md:text-sm font-medium tracking-wider uppercase text-white">
              We'd Love to Hear From You
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6 text-white animate-slide-up tracking-tight text-shadow-lg">
            Get in Touch
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-white/90 animate-slide-up font-light leading-relaxed">
            Reach out to us for bookings, inquiries, or to plan your perfect Himalayan adventure.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-background to-transparent z-10" />
      </section>

      {/* Main Grid Section */}
      <section className="py-20 container mx-auto px-4 relative z-20 -mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Info Column */}
          <div className="lg:col-span-1 space-y-6 animate-slide-up">
            <div className="bg-card rounded-2xl border border-border/50 shadow-lg overflow-hidden">
              <div className="bg-green-50 dark:bg-green-950/40 p-6 border-b border-border/50">
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Contact Information
                </h3>
                <p className="text-xs text-muted-foreground mt-1">Ways to reach our team</p>
              </div>

              <div className="p-6 space-y-6">
                <div className="flex items-start space-x-4 group">
                  <div className="bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400 p-3 rounded-full group-hover:bg-green-700 group-hover:text-white transition-colors duration-300">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-foreground">Location</h4>
                    <p className="text-muted-foreground text-xs mt-1 leading-relaxed">
                      {contactInfo.location}
                    </p>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group">
                  <div className="bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400 p-3 rounded-full group-hover:bg-green-700 group-hover:text-white transition-colors duration-300">
                    <Phone size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-foreground">Phone</h4>
                    <a
                      href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
                      className="text-green-700 dark:text-green-400 hover:underline text-xs block mt-1 font-medium"
                    >
                      {contactInfo.phone}
                    </a>
                    {contactInfo.phone2 && (
                      <a
                        href={`tel:${contactInfo.phone2.replace(/\s/g, '')}`}
                        className="text-green-700 dark:text-green-400 hover:underline text-xs block font-medium"
                      >
                        {contactInfo.phone2}
                      </a>
                    )}
                  </div>
                </div>

                <div className="flex items-start space-x-4 group">
                  <div className="bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400 p-3 rounded-full group-hover:bg-green-700 group-hover:text-white transition-colors duration-300">
                    <Mail size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-foreground">Email</h4>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="text-green-700 dark:text-green-400 hover:underline text-xs mt-1 block font-medium"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-4 group">
                  <div className="bg-green-100 text-green-700 dark:bg-green-950 dark:text-green-400 p-3 rounded-full group-hover:bg-green-700 group-hover:text-white transition-colors duration-300">
                    <Clock size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-sm text-foreground">Office Hours</h4>
                    <p className="text-muted-foreground text-xs mt-1 leading-relaxed">
                      Monday - Sunday
                      <br />
                      9:00 AM - 8:00 PM IST
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Preview Card */}
            <div className="bg-card rounded-2xl border border-border/50 shadow-lg overflow-hidden">
              <div className="bg-green-50 dark:bg-green-950/40 p-4 border-b border-border/50 flex items-center gap-2">
                <MapIcon size={18} className="text-green-700 dark:text-green-400" />
                <h4 className="font-display text-lg font-bold text-foreground">Find Us</h4>
              </div>
              <div className="aspect-square w-full bg-muted">
                <iframe
                  src={contactInfo.mapEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="grayscale hover:grayscale-0 transition-all duration-500"
                  title="Resort Location"
                />
              </div>
            </div>
          </div>

          {/* Contact Form Column */}
          <div className="lg:col-span-2 animate-slide-up">
            <div className="bg-card rounded-2xl border border-border/50 shadow-lg h-full overflow-hidden">
              <div className="bg-green-50 dark:bg-green-950/40 p-6 md:p-8 border-b border-border/50">
                <h3 className="font-display text-2xl font-bold text-foreground">
                  Send Us a Message
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  Fill out the form below and our Himalayan team will get back to you shortly.
                </p>
              </div>

              <div className="p-6 md:p-8">
                {submitted ? (
                  <div className="flex items-center gap-3 p-5 bg-green-50 dark:bg-green-950/40 border border-green-200 dark:border-green-800 rounded-xl text-green-800 dark:text-green-300">
                    <CheckCircle2 className="w-6 h-6 text-green-600 shrink-0" />
                    <div>
                      <h4 className="font-bold text-sm">Message Sent Successfully!</h4>
                      <p className="text-xs mt-0.5">
                        Thank you for reaching out. A guest experience host will get back to you within 2-4 hours.
                      </p>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <label htmlFor="name" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Your Name
                        </label>
                        <input
                          type="text"
                          id="name"
                          name="name"
                          placeholder="e.g. Rahul Sharma"
                          required
                          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                        />
                      </div>

                      <div className="space-y-2">
                        <label htmlFor="email" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                          Email Address
                        </label>
                        <input
                          type="email"
                          id="email"
                          name="email"
                          placeholder="e.g. rahul@example.com"
                          required
                          className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="phone" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        placeholder="+91 98765 43210"
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="subject" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Subject
                      </label>
                      <input
                        type="text"
                        id="subject"
                        name="subject"
                        placeholder="Booking inquiry / Day package / Custom package"
                        required
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-green-600"
                      />
                    </div>

                    <div className="space-y-2">
                      <label htmlFor="message" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                        Your Message
                      </label>
                      <textarea
                        id="message"
                        name="message"
                        placeholder="Tell us about your travel dates, preferred stay category, or specific requests..."
                        rows={5}
                        required
                        className="w-full px-4 py-3 rounded-xl border border-border bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-green-600 resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto px-8 py-3.5 bg-green-700 hover:bg-green-800 text-white font-semibold text-sm rounded-xl transition shadow-lg hover:shadow-green-700/20 flex items-center justify-center gap-2"
                    >
                      <Send size={16} />
                      <span>Send Message</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 bg-muted/30 border-t border-border/50">
        <div className="container mx-auto px-4 max-w-3xl">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-display font-bold mb-3 text-foreground">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground text-sm max-w-xl mx-auto">
              Quick answers to common questions about our mountain bookings and adventure services.
            </p>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="bg-card border border-border/50 rounded-xl overflow-hidden shadow-sm"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full flex items-center justify-between p-5 text-left font-medium text-base text-foreground"
                  >
                    <span>{faq.question}</span>
                    <ChevronDown
                      size={18}
                      className={cn(
                        'text-muted-foreground transition-transform duration-200',
                        isOpen && 'rotate-180 text-green-700'
                      )}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-5 text-sm text-muted-foreground leading-relaxed">
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
