'use client';

import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, X, ZoomIn, Image as ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function GalleryPage() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const defaultGalleryImages = [
    {
      id: 1,
      src: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=800&q=80',
      alt: 'Deer in Forest',
      category: 'wildlife',
      description: 'A majestic deer spotted roaming gently in the dense Himalayan deodar forests.',
    },
    {
      id: 2,
      src: 'https://images.unsplash.com/photo-1433086966358-54859d0ed716?auto=format&fit=crop&w=800&q=80',
      alt: 'Cascading Waterfall',
      category: 'landscape',
      description: 'Crystal-clear glacial water cascading violently through rugged pine cliffs.',
    },
    {
      id: 3,
      src: 'https://images.unsplash.com/photo-1482938289607-e9573fc25ebb?auto=format&fit=crop&w=800&q=80',
      alt: 'River Rafting',
      category: 'adventure',
      description: 'The adrenaline-surging thrill of tackling Grade IV rapids on the Beas river.',
    },
    {
      id: 4,
      src: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80',
      alt: 'Misty Forest',
      category: 'landscape',
      description: 'Morning mist embracing ancient cedar and silver birch trees at dawn.',
    },
    {
      id: 5,
      src: 'https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&w=800&q=80',
      alt: 'Sunlight Through Trees',
      category: 'landscape',
      description: 'Golden hour amber magic streaming across private hillside trails.',
    },
    {
      id: 6,
      src: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=800&q=80',
      alt: 'Mountain Sunrise',
      category: 'landscape',
      description: 'First rays of Himalayan sunlight touching the snow-kissed alpine peaks.',
    },
    {
      id: 7,
      src: 'https://images.unsplash.com/photo-1470813740244-df37b8c1edcb?auto=format&fit=crop&w=800&q=80',
      alt: 'Starry Night Camping',
      category: 'night',
      description: 'Sleeping directly under a pristine, zero-pollution blanket of billions of stars.',
    },
    {
      id: 8,
      src: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=800&q=80',
      alt: 'Foggy Mountains',
      category: 'landscape',
      description: 'Mystical valley fog rolling gently over deep mountain ridges.',
    },
    {
      id: 9,
      src: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=800&q=80',
      alt: 'River Rapids',
      category: 'water',
      description: 'The soothing, perpetual symphony of pure mountain streams.',
    },
    {
      id: 10,
      src: 'https://images.unsplash.com/photo-1458668383970-8ddd3927deed?auto=format&fit=crop&w=800&q=80',
      alt: 'Snow Peaks',
      category: 'landscape',
      description: 'Towering snow-clad peaks overlooking our luxury geodesic sanctuaries.',
    },
    {
      id: 11,
      src: 'https://images.unsplash.com/photo-1504893524553-b855bce32c67?auto=format&fit=crop&w=800&q=80',
      alt: 'River Rocks',
      category: 'water',
      description: "Nature's sculptural river boulders nestled beside our riverside retreat.",
    },
    {
      id: 12,
      src: 'https://images.unsplash.com/photo-1523712999610-f77fbcfc3843?auto=format&fit=crop&w=800&q=80',
      alt: 'Sunbeam in Forest',
      category: 'landscape',
      description: 'A crystalline shaft of sunlight piercing through dense highland canopy.',
    },
  ];

  const [galleryImages, setGalleryImages] = useState<any[]>(defaultGalleryImages);

  React.useEffect(() => {
    async function loadGallery() {
      try {
        const res = await fetch('/api/public/gallery');
        const data = await res.json();
        if (Array.isArray(data) && data.length > 0) {
          const mapped = data.map((img: any) => ({
            id: img.id,
            src: img.imageUrl,
            alt: img.title,
            category: (img.category || 'landscape').toLowerCase().replace(/\s+/g, '-'),
            description: img.title,
          }));
          setGalleryImages(mapped);
        }
      } catch (e) {
        console.error('Failed to load gallery from API', e);
      }
    }
    loadGallery();
  }, []);

  const categories = [
    { id: 'all', label: 'All Photos' },
    { id: 'landscape', label: 'Landscapes' },
    { id: 'wildlife', label: 'Wildlife' },
    { id: 'adventure', label: 'Adventure' },
    { id: 'night', label: 'Night Sky' },
    { id: 'water', label: 'Water Bodies' },
  ];

  const filteredImages =
    selectedCategory === 'all'
      ? galleryImages
      : galleryImages.filter((img) =>
        img.category.toLowerCase().includes(selectedCategory.toLowerCase()) ||
        selectedCategory.toLowerCase().includes(img.category.toLowerCase())
      );

  React.useEffect(() => {
    if (selectedImage) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [selectedImage]);

  const openModal = (src: string) => {
    setSelectedImage(src);
  };

  const closeModal = () => {
    setSelectedImage(null);
  };

  const getCurrentIndex = () => {
    if (!selectedImage) return -1;
    return filteredImages.findIndex((img) => img.src === selectedImage);
  };

  const navigateImage = (direction: 'next' | 'prev') => {
    const currentIndex = getCurrentIndex();
    if (currentIndex === -1) return;

    const newIndex =
      direction === 'next'
        ? (currentIndex + 1) % filteredImages.length
        : (currentIndex - 1 + filteredImages.length) % filteredImages.length;

    setSelectedImage(filteredImages[newIndex].src);
  };

  return (
    <div className="bg-background font-sans text-foreground">
      {/* Hero Section */}
      <section className="relative h-[50vh] md:h-[60vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center z-0"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1920&q=80')",
          }}
        >
          <div className="absolute inset-0 bg-black/45 backdrop-blur-[2px]" />
        </div>

        <div className="relative z-10 container mx-auto text-center px-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6 animate-fade-in">
            <ImageIcon size={14} className="text-yellow-400" />
            <span className="text-xs md:text-sm font-medium tracking-wider uppercase text-white">
              Visual Journey
            </span>
          </div>
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-display font-bold mb-6 text-white animate-slide-up tracking-tight text-shadow-lg">
            Our Gallery
          </h1>
          <p className="text-lg md:text-xl max-w-2xl mx-auto text-white/90 animate-slide-up font-light leading-relaxed">
            Immerse yourself in the breathtaking beauty of The Offbeat Himalayas through our lens.
          </p>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-24 bg-gradient-to-t from-background to-transparent z-10" />
      </section>

      {/* Gallery Content */}
      <section className="py-16 container mx-auto px-4">
        {/* Filter Categories */}
        <div className="flex flex-wrap justify-center gap-2.5 mb-12 animate-slide-up">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={cn(
                'rounded-full px-5 py-2 text-sm font-medium transition-all duration-300',
                selectedCategory === category.id
                  ? 'bg-green-700 text-white shadow-md scale-105'
                  : 'bg-muted text-muted-foreground hover:bg-muted/80'
              )}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredImages.map((image, index) => (
            <div
              key={image.id}
              className="group relative bg-card rounded-2xl overflow-hidden shadow-sm border border-border/50 hover:shadow-xl transition-all duration-500 hover:-translate-y-1 animate-fade-in cursor-pointer flex flex-col"
              style={{ animationDelay: `${index * 50}ms` }}
              onClick={() => openModal(image.src)}
            >
              <div className="aspect-[4/3] overflow-hidden relative bg-gray-100 dark:bg-gray-800">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/25 transition-colors duration-300" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/20 backdrop-blur-md p-3.5 rounded-full text-white border border-white/30 shadow-lg">
                    <ZoomIn size={22} />
                  </div>
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex justify-between items-start mb-2 gap-2">
                    <h3 className="font-display font-semibold text-base text-foreground group-hover:text-green-700 dark:group-hover:text-green-400 transition-colors">
                      {image.alt}
                    </h3>
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-muted text-muted-foreground uppercase tracking-wide">
                      {image.category}
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2 leading-relaxed">
                    {image.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredImages.length === 0 && (
          <div className="text-center py-20">
            <p className="text-lg text-muted-foreground">No images found in this category.</p>
            <button
              onClick={() => setSelectedCategory('all')}
              className="mt-4 px-4 py-2 bg-green-700 text-white rounded-lg text-xs font-semibold"
            >
              View all photos
            </button>
          </div>
        )}
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-3 sm:p-4 backdrop-blur-md animate-in fade-in duration-200"
          onClick={closeModal}
        >
          <div
            className="relative w-full max-w-6xl h-full flex flex-col items-center justify-between py-4"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar with Counter and Close Button */}
            <div className="w-full flex items-center justify-between px-2 sm:px-4 z-50">
              <span className="text-white/80 font-mono text-xs sm:text-sm">
                {getCurrentIndex() + 1} / {filteredImages.length}
              </span>
              <button
                onClick={closeModal}
                className="text-white/80 hover:text-white p-2 sm:p-2.5 rounded-full hover:bg-white/10 transition-all min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
                aria-label="Close lightbox"
              >
                <X size={26} />
              </button>
            </div>

            {/* Main Image Stage */}
            <div className="flex items-center justify-between w-full flex-1 gap-2 sm:gap-4 overflow-hidden my-2">
              <button
                onClick={() => navigateImage('prev')}
                className="hidden md:flex bg-white/10 text-white p-3.5 rounded-full hover:bg-white/20 transition-all backdrop-blur-md border border-white/15 hover:scale-110 min-w-[48px] min-h-[48px] items-center justify-center cursor-pointer shrink-0"
                aria-label="Previous image"
              >
                <ArrowLeft size={22} />
              </button>

              <div className="relative flex-1 h-full flex items-center justify-center overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedImage}
                  alt="Gallery preview"
                  className="max-h-[60vh] sm:max-h-[70vh] md:max-h-[78vh] max-w-full object-contain rounded-xl shadow-2xl animate-in zoom-in-95 duration-200"
                />
              </div>

              <button
                onClick={() => navigateImage('next')}
                className="hidden md:flex bg-white/10 text-white p-3.5 rounded-full hover:bg-white/20 transition-all backdrop-blur-md border border-white/15 hover:scale-110 min-w-[48px] min-h-[48px] items-center justify-center cursor-pointer shrink-0"
                aria-label="Next image"
              >
                <ArrowRight size={22} />
              </button>
            </div>

            {/* Bottom Caption and Mobile Controls */}
            <div className="w-full text-center px-4 space-y-3 shrink-0">
              <div className="bg-black/60 backdrop-blur-md p-3 sm:p-4 rounded-xl max-w-xl mx-auto border border-white/10">
                <h3 className="text-base sm:text-lg font-display font-bold text-white mb-0.5">
                  {filteredImages[getCurrentIndex()]?.alt}
                </h3>
                <p className="text-white/80 text-xs line-clamp-2 max-w-lg mx-auto">
                  {filteredImages[getCurrentIndex()]?.description}
                </p>
              </div>

              {/* Mobile Navigation Controls */}
              <div className="flex md:hidden justify-center items-center gap-6">
                <button
                  onClick={() => navigateImage('prev')}
                  className="bg-white/15 text-white p-3 rounded-full hover:bg-white/25 transition-all min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
                  aria-label="Previous image"
                >
                  <ArrowLeft size={18} />
                </button>
                <span className="text-white/60 font-mono text-xs">
                  {getCurrentIndex() + 1} / {filteredImages.length}
                </span>
                <button
                  onClick={() => navigateImage('next')}
                  className="bg-white/15 text-white p-3 rounded-full hover:bg-white/25 transition-all min-w-[44px] min-h-[44px] flex items-center justify-center cursor-pointer"
                  aria-label="Next image"
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
