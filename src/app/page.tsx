'use client';

import { Navigation } from '@/components/ui';
import { Hero, CaseStudies, Skills, Values, Contact } from '@/components/sections';

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <CaseStudies />
        <Skills />
        <Values />
        <Contact />
      </main>
    </>
  );
}
