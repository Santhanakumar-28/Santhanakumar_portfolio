import React from 'react';
import { PageTransition } from '../components/layout/PageTransition';
import { Hero } from '../components/sections/Hero';
import { About } from '../components/sections/About';
import { Skills } from '../components/sections/Skills';
import { TechStack } from '../components/sections/TechStack';
import { Services } from '../components/sections/Services';
import { Experience } from '../components/sections/Experience';
import { Education } from '../components/sections/Education';
import { Certifications } from '../components/sections/Certifications';
import { Projects } from '../components/sections/Projects';
import { GitHubStats } from '../components/sections/GitHubStats';
import { CodingProfiles } from '../components/sections/CodingProfiles';
import { Achievements } from '../components/sections/Achievements';
import { Resume } from '../components/sections/Resume';
import { Contact } from '../components/sections/Contact';
import { SEOHead } from '../components/common/SEOHead';

export const HomePage: React.FC = () => {
  return (
    <PageTransition>
      <SEOHead />
      <Hero />
      <About />
      <Skills />
      <TechStack />
      <Services />
      <Experience />
      <Education />
      <Certifications />
      <Projects />
      <GitHubStats />
      <CodingProfiles />
      <Achievements />
      <Resume />
      <Contact />
    </PageTransition>
  );
};
