import React, { useState } from 'react';
import type { ProjectItem } from './types';
import { PERSONAL_INFO } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BrandsSection } from './components/BrandsSection';
import { ServicesSection } from './components/ServicesSection';
import { ToolsSection } from './components/ToolsSection';
import { PortfolioGrid } from './components/PortfolioGrid';
import { AboutSection } from './components/AboutSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { WorkflowSection } from './components/WorkflowSection';
import { FAQSection } from './components/FAQSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { VideoModal } from './components/VideoModal';

export const App: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedService, setSelectedService] = useState<string>('Video Editing');

  const handleOpenShowreel = () => {
    const showreelProject: ProjectItem = {
      id: 'official-showreel',
      title: PERSONAL_INFO.showreel.title,
      client: 'Pervez Mosaraf — Featured Showcase',
      category: 'motion',
      format: '16:9',
      aspectRatio: '16/9',
      thumbnailUrl: PERSONAL_INFO.showreel.thumbnail,
      videoUrl: PERSONAL_INFO.showreel.videoUrl,
      videoType: PERSONAL_INFO.showreel.videoType,
      duration: PERSONAL_INFO.showreel.duration,
      views: 'Featured Showcase',
      description:
        'SaaS Product & Workflow Explainer animation featuring modern UI motion design, kinetic transitions, and high-retention storytelling.',
      softwareUsed: ['After Effects', 'Premiere Pro', 'Illustrator'],
      featured: true,
      metrics: {
        views: 'Featured Showcase',
        subscribersGained: 'Conversion Optimized',
      },
    };
    setSelectedProject(showreelProject);
  };

  const handleSelectService = (serviceTitle: string) => {
    setSelectedService(serviceTitle);
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-black text-ink-200 flex flex-col font-sans selection:bg-flame selection:text-white">
      <Navbar onOpenShowreel={handleOpenShowreel} />

      <main className="flex-grow">
        {/* Reference Flow: Hero -> Brands & Stats -> Services -> Tools -> Featured Videos -> About -> Proof -> Contact */}
        <Hero onOpenShowreel={handleOpenShowreel} />
        <BrandsSection />
        <ServicesSection onSelectService={handleSelectService} />
        <ToolsSection />
        <PortfolioGrid onSelectProject={(project) => setSelectedProject(project)} />
        <AboutSection />
        <TestimonialsSection />
        <BeforeAfterSection />
        <WorkflowSection />
        <FAQSection />
        <ContactSection initialPackage={selectedService} />
      </main>

      <Footer />

      <VideoModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
};

export default App;
