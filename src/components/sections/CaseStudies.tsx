'use client';

import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useVoiceStore } from '@/stores/voiceStore';
import { caseStudies } from '@/data/content';
import { CaseStudy } from '@/types';

function CaseStudyCard({ study, isSelected, onSelect }: {
  study: CaseStudy;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className={`
        bg-white rounded-2xl overflow-hidden shadow-sm
        border-2 transition-colors duration-300
        ${isSelected ? 'border-amber-400' : 'border-transparent hover:border-stone-200'}
      `}
    >
      {/* Thumbnail placeholder */}
      <div className="aspect-video bg-gradient-to-br from-stone-100 to-stone-200 relative">
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-4xl">{study.category === 'Healthcare' ? '🏥' : study.category === 'Fintech' ? '💰' : '📱'}</span>
        </div>
        {/* Category badge */}
        <div className="absolute top-4 left-4">
          <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-sm font-medium text-stone-700">
            {study.category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-serif font-semibold text-stone-800 mb-2">
          {study.title}
        </h3>
        <p className="text-stone-600 mb-4">{study.subtitle}</p>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-4">
          {study.tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-1 bg-stone-100 rounded text-xs text-stone-600"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Expand button */}
        <button
          onClick={onSelect}
          className="text-amber-600 hover:text-amber-700 font-medium text-sm flex items-center gap-1"
        >
          {isSelected ? 'Show less' : 'Learn more'}
          <motion.svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            animate={{ rotate: isSelected ? 180 : 0 }}
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </motion.svg>
        </button>

        {/* Expanded content */}
        <AnimatePresence>
          {isSelected && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="overflow-hidden"
            >
              <div className="pt-6 space-y-6">
                {/* Challenge */}
                <div>
                  <h4 className="text-sm font-semibold text-stone-500 uppercase tracking-wider mb-2">
                    The Challenge
                  </h4>
                  <p className="text-stone-700">{study.challenge}</p>
                </div>

                {/* Approach */}
                <div>
                  <h4 className="text-sm font-semibold text-stone-500 uppercase tracking-wider mb-2">
                    My Approach
                  </h4>
                  <p className="text-stone-700">{study.approach}</p>
                </div>

                {/* Impact */}
                <div>
                  <h4 className="text-sm font-semibold text-stone-500 uppercase tracking-wider mb-2">
                    Impact
                  </h4>
                  <ul className="space-y-2">
                    {study.impact.map((item, i) => (
                      <li key={i} className="flex items-start gap-2 text-stone-700">
                        <span className="text-amber-500 mt-1">✓</span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-stone-100">
                  {study.metrics.map((metric) => (
                    <div key={metric.label} className="text-center">
                      <p className="text-2xl font-semibold text-amber-600">{metric.value}</p>
                      <p className="text-xs text-stone-500">{metric.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.article>
  );
}

export function CaseStudies() {
  const { selectedCaseId, filteredCategory, setSelectedCase, setFilteredCategory } = useVoiceStore();

  // Filter case studies based on category
  const filteredStudies = useMemo(() => {
    if (!filteredCategory) return caseStudies;
    return caseStudies.filter((study) => study.category === filteredCategory);
  }, [filteredCategory]);

  // Get unique categories
  const categories = useMemo(() => {
    return Array.from(new Set(caseStudies.map((s) => s.category)));
  }, []);

  const handleSelect = (id: string) => {
    setSelectedCase(selectedCaseId === id ? null : id);
  };

  return (
    <section
      id="work"
      className="py-20 px-6 bg-stone-50"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-serif font-semibold text-stone-800 mb-4">
            Featured Work
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            A selection of projects that showcase my approach to product management—from discovery to delivery.
          </p>
        </motion.div>

        {/* Category filter */}
        <motion.div
          className="flex justify-center gap-2 mb-10"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <button
            onClick={() => setFilteredCategory(null)}
            className={`
              px-4 py-2 rounded-full text-sm font-medium transition-colors
              ${!filteredCategory
                ? 'bg-amber-500 text-white'
                : 'bg-white text-stone-600 hover:bg-stone-100'
              }
            `}
          >
            All
          </button>
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilteredCategory(category)}
              className={`
                px-4 py-2 rounded-full text-sm font-medium transition-colors
                ${filteredCategory === category
                  ? 'bg-amber-500 text-white'
                  : 'bg-white text-stone-600 hover:bg-stone-100'
                }
              `}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Case studies grid */}
        <motion.div
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-8"
          layout
        >
          <AnimatePresence mode="popLayout">
            {filteredStudies.map((study) => (
              <CaseStudyCard
                key={study.id}
                study={study}
                isSelected={selectedCaseId === study.id}
                onSelect={() => handleSelect(study.id)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty state */}
        {filteredStudies.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <p className="text-stone-500">No projects found in this category.</p>
          </motion.div>
        )}
      </div>
    </section>
  );
}
