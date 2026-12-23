import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, Tag, X, ArrowUpRight, Image as ImageIcon } from 'lucide-react';
import { galleryCategories, galleryEntries } from '../data/galleryData';
import { AmbientBackground, PageHeader, StatRow, NextChapter } from '../components/PageChrome';

function GalleryImage({ src, alt, className }) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F3EEE5] via-[#F7F3EC] to-[#F3EEE5] border-b border-[#E3DCCE] text-gray-600 ${className}`}
      >
        <ImageIcon size={32} className="text-[#24407C]/50 mb-2" />
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#6B6459]">
          Field Log
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      decoding="async"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedEntry, setSelectedEntry] = useState(null);

  const filteredEntries =
    activeCategory === "All"
      ? galleryEntries
      : galleryEntries.filter((entry) => entry.category === activeCategory);

  useEffect(() => {
    document.body.style.overflow = selectedEntry ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedEntry]);

  return (
    <div className="relative overflow-hidden py-4 md:py-6">
      <AmbientBackground />

      <div className="relative z-10 mx-auto max-w-7xl px-1 md:px-2">
        <PageHeader
          chapter="Chapter 05"
          eyebrow="Gallery // 相簿"
          title="Journey"
          accent="field logs"
          chips={['Career & Awards', 'Events & Seminars', 'Academic & R&D', 'Travels']}
        >
          Milestones across engineering, community, career, and travels — from Bacolod
          community events to relocating to Taiwan. Open any card to read the full story.
        </PageHeader>

        <StatRow
          stats={[
            { value: '8', label: 'Field logs', detail: 'Stories behind the milestones' },
            { value: '2', label: 'Countries', detail: 'Philippines → Taiwan' },
            { value: '2025–26', label: 'Seasons covered', detail: 'DevFest to INTENSE relocation' },
            { value: '4', label: 'Categories', detail: 'Career, events, research, travels' },
          ]}
        />

        {/* Category Filter Tabs */}
        <div className="mb-7 flex flex-wrap gap-3">
          {galleryCategories.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-widest transition-all duration-300 border ${
                  isActive
                    ? 'bg-[#24407C] text-[#FAF7F2] font-semibold border-[#24407C] shadow-lg shadow-[#1C1A17]/10'
                    : 'glass text-[#6B6459] border-[#E3DCCE] hover:border-[#24407C]/40 hover:text-[#1C1A17]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Gallery Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredEntries.map((entry) => (
              <motion.article
                layout
                key={entry.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                onClick={() => setSelectedEntry(entry)}
                className="glass group rounded-[2rem] border-[#E3DCCE] hover:border-[#24407C]/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-sm flex flex-col overflow-hidden cursor-pointer"
              >
                {/* Cover Photo */}
                <div className="relative h-56 w-full overflow-hidden bg-[#FAF7F2]">
                  <GalleryImage
                    src={entry.coverImage}
                    alt={entry.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#FFFFFF] via-transparent to-transparent opacity-80" />

                  {/* Category Pill */}
                  <span className="absolute top-4 left-4 text-[10px] font-mono uppercase tracking-widest bg-[#FAF7F2]/80 backdrop-blur-md text-[#24407C] px-3 py-1.5 rounded-full border border-[#24407C]/30">
                    {entry.category}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-7 flex flex-col flex-grow">
                  <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono text-[#6B6459] mb-3">
                    <span className="flex items-center gap-1.5">
                      <Calendar size={12} className="text-[#24407C]" />
                      {entry.date}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <MapPin size={12} className="text-[#24407C]" />
                      {entry.location}
                    </span>
                  </div>

                  <h3 className="text-xl font-semibold text-[#1C1A17] group-hover:text-[#35579E] transition-colors leading-snug mb-3">
                    {entry.title}
                  </h3>

                  <p className="text-[#6B6459] text-sm leading-relaxed mb-6 flex-grow">
                    {entry.excerpt}
                  </p>

                  <div className="pt-4 border-t border-[#E3DCCE] flex items-center justify-between text-xs font-mono text-[#6B6459] group-hover:text-[#24407C] transition-colors">
                    <span>Read Field Log</span>
                    <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
        <NextChapter chapter="06 · Contact" title="Enjoyed the journey? Say kumusta" text="Semiconductor equipment, AIoT, automation, or life in Taiwan — my inbox is open." to="/contact" cta="Continue to Contact" />
      </div>

      {/* Full Blog Entry Modal */}
      <AnimatePresence>
        {selectedEntry && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedEntry(null)}
              className="absolute inset-0 bg-[#FAF7F2]/85 backdrop-blur-md cursor-pointer"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="glass relative w-full max-w-3xl max-h-[88vh] overflow-y-auto rounded-[2rem] border-[#E3DCCE] shadow-2xl shadow-[#1C1A17]/10"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedEntry(null)}
                className="absolute top-5 right-5 z-20 p-2.5 bg-[#FAF7F2]/70 hover:bg-[#24407C] text-[#1C1A17] hover:text-[#FAF7F2] rounded-full border border-[#E3DCCE] transition-colors"
              >
                <X size={20} />
              </button>

              {/* Hero Image */}
              <div className="relative h-64 sm:h-80 w-full bg-[#FAF7F2]">
                <GalleryImage
                  src={selectedEntry.coverImage}
                  alt={selectedEntry.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#FFFFFF] via-[#F7F3EC]/20 to-transparent" />
              </div>

              {/* Blog Content */}
              <div className="p-8 md:p-10 -mt-12 relative z-10">
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="text-[10px] font-mono uppercase tracking-widest bg-[#24407C]/15 text-[#24407C] px-3 py-1 rounded-full border border-[#24407C]/30">
                    {selectedEntry.category}
                  </span>
                  <span className="text-xs font-mono text-[#6B6459] flex items-center gap-1.5">
                    <Calendar size={13} className="text-[#24407C]" /> {selectedEntry.date}
                  </span>
                  <span className="text-xs font-mono text-[#6B6459] flex items-center gap-1.5">
                    <MapPin size={13} className="text-[#24407C]" /> {selectedEntry.location}
                  </span>
                </div>

                <h2 className="text-2xl md:text-4xl font-semibold text-[#1C1A17] mb-6 leading-tight">
                  {selectedEntry.title}
                </h2>

                <div className="space-y-5 text-[#45413A] leading-relaxed text-sm md:text-base mb-8">
                  {selectedEntry.story.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>

                {/* Tags */}
                <div className="pt-6 border-t border-[#E3DCCE] flex flex-wrap items-center gap-2">
                  <Tag size={14} className="text-[#24407C] mr-1" />
                  {selectedEntry.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-mono border border-[#E3DCCE] px-3 py-1 rounded-lg bg-[#FAF7F2]/60 text-[#6B6459]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}