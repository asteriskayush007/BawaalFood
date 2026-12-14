import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Maximize2, X } from 'lucide-react';
import {
  CATEGORIES,
  GALLERY_PHOTOS,
  type CategoryId,
  type GalleryPhoto,
} from '../data/menu';
import { ScallopDivider } from '../components/DesiPrimitives';

export const GalleryPage: React.FC = () => {
  const [filter, setFilter] = useState<CategoryId | 'ALL'>('ALL');
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  const visiblePhotos =
    filter === 'ALL'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === filter);

  return (
    <div className="bg-[#FFF4DF] text-[#191512]">
      {/* Banner */}
      <section className="bg-[#F07824] text-[#191512] py-12 sm:py-16">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div>
            <div className="font-display font-bold text-xs uppercase tracking-[0.2em] text-[#191512] mb-2">
              Mood Kaisa Bhi Ho, Food Bawaal Hona Chahiye!
            </div>
            <h1 className="font-poster uppercase text-4xl sm:text-6xl lg:text-7xl leading-none text-[#FFF4DF] drop-shadow-[3px_3px_0_#191512]">
              Bawaal <span className="text-[#FFC928]">Food Gallery</span>
            </h1>
            <p className="font-hindi text-xl sm:text-2xl font-bold text-[#191512] mt-3">
              तवा, स्टीमर और वॉक से सीधी झलक!
            </p>
          </div>
          <p className="font-body text-sm sm:text-base text-[#191512] font-medium max-w-md">
            Tap any frame to inspect our rolls, bamboo momos, crispy Chinese starters, and wok-tossed noodles up close.
          </p>
        </div>
      </section>

      <ScallopDivider topColor="#F07824" bottomColor="#FFF4DF" />

      {/* Category Filter + Masonry Grid */}
      <section className="max-w-[1320px] mx-auto px-4 sm:px-8 lg:px-12 py-12 sm:py-16 space-y-8">
        <div className="flex flex-wrap items-center gap-5 border-b-2 border-[#191512] pb-3">
          <button
            type="button"
            onClick={() => setFilter('ALL')}
            className={`font-poster uppercase text-lg pb-1 border-b-[3px] cursor-pointer ${
              filter === 'ALL'
                ? 'border-[#D92720] text-[#D92720]'
                : 'border-transparent text-[#191512]/70 hover:text-[#191512]'
            }`}
          >
            All Photos
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilter(cat.id)}
              className={`font-poster uppercase text-lg pb-1 border-b-[3px] cursor-pointer ${
                filter === cat.id
                  ? 'border-[#D92720] text-[#D92720]'
                  : 'border-transparent text-[#191512]/70 hover:text-[#191512]'
              }`}
            >
              {cat.name}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 auto-rows-[230px] gap-5">
          {visiblePhotos.map((photo) => {
            const spanClass =
              photo.span === 'tall'
                ? 'sm:row-span-2'
                : photo.span === 'wide'
                ? 'sm:col-span-2'
                : '';

            return (
              <button
                key={photo.id}
                type="button"
                onClick={() => setSelectedPhoto(photo)}
                className={`group relative overflow-hidden border-2 border-[#191512] shadow-[6px_6px_0_#191512] bg-[#191512] text-left cursor-pointer ${spanClass}`}
              >
                <img
                  src={photo.image}
                  alt={photo.title}
                  loading="lazy"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#191512]/90 via-[#191512]/20 to-transparent"
                  aria-hidden="true"
                />
                <span className="absolute top-3 right-3 w-8 h-8 bg-[#FFF4DF] border border-[#191512] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </span>
                <div className="absolute bottom-3 left-4 right-4 text-[#FFF4DF]">
                  <span className="font-hindi text-xs text-[#FFC928] font-bold">
                    {photo.hindi}
                  </span>
                  <h2 className="font-poster uppercase text-lg leading-tight">
                    {photo.title}
                  </h2>
                  <p className="font-body text-xs text-[#FFF4DF]/80 mt-0.5 line-clamp-2">
                    {photo.caption}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
            className="fixed inset-0 z-50 bg-[#191512]/85 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.92, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.92, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-2xl w-full bg-[#FFF4DF] border-2 border-[#191512] shadow-[10px_10px_0_#FFC928] overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setSelectedPhoto(null)}
                aria-label="Close photo"
                className="absolute top-3 right-3 z-20 w-9 h-9 bg-[#FFC928] text-[#191512] border-2 border-[#191512] flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="max-h-[65vh] w-full bg-[#191512] overflow-hidden">
                <img
                  src={selectedPhoto.image}
                  alt={selectedPhoto.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-5">
                <span className="font-hindi text-sm font-bold text-[#D92720]">
                  {selectedPhoto.hindi}
                </span>
                <h3 className="font-poster uppercase text-2xl">{selectedPhoto.title}</h3>
                <p className="font-body text-sm text-[#191512]/80 mt-1">
                  {selectedPhoto.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
