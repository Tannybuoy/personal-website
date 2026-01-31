'use client';

import { motion } from 'framer-motion';
import { values } from '@/data/content';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1 },
};

export function Values() {
  return (
    <section
      id="values"
      className="py-20 px-6 bg-gradient-to-b from-stone-50 to-amber-50"
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-serif font-semibold text-stone-800 mb-4">
            My Product Philosophy
          </h2>
          <p className="text-lg text-stone-600 max-w-2xl mx-auto">
            The principles that guide how I approach product development and team collaboration.
          </p>
        </motion.div>

        {/* Values grid */}
        <motion.div
          className="grid md:grid-cols-2 gap-6"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {values.map((value) => (
            <motion.div
              key={value.id}
              variants={itemVariants}
              className="bg-white rounded-2xl p-8 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start gap-4">
                {/* Icon */}
                <div className="w-14 h-14 bg-amber-100 rounded-xl flex items-center justify-center text-2xl flex-shrink-0">
                  {value.icon}
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-xl font-semibold text-stone-800 mb-2">
                    {value.title}
                  </h3>
                  <p className="text-stone-600 leading-relaxed">
                    {value.description}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Quote */}
        <motion.blockquote
          className="mt-16 text-center"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
        >
          <p className="text-2xl font-serif text-stone-700 italic max-w-3xl mx-auto">
            &ldquo;The goal isn&apos;t to build features—it&apos;s to solve problems worth solving.&rdquo;
          </p>
        </motion.blockquote>
      </div>
    </section>
  );
}
