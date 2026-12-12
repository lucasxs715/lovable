import { useState } from 'react';
import { MotionConfig, useReducedMotion } from 'motion/react';
import type { PlanId, ProjectItem, ServiceItem } from './data/atelierData';
import { mapPlanToProjectType } from './utils/studioLogic';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ExperienceSection } from './components/ExperienceSection';
import { MethodSection } from './components/MethodSection';
import { ServicesSection } from './components/ServicesSection';
import { PortfolioSection } from './components/PortfolioSection';
import { DifferentialsAndTeamSection } from './components/DifferentialsAndTeamSection';
import { PlansAndProofSection } from './components/PlansAndProofSection';
import { FaqAndContactSection } from './components/FaqAndContactSection';
import { Footer } from './components/Footer';
import { ProjectModal, ServiceModal } from './components/DetailModals';

export default function App() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [selectedProjectType, setSelectedProjectType] = useState<string>('Arquitetura Completa');

  const scrollToSection = (selector: string) => {
    const element = document.querySelector(selector);
    if (element) {
      element.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  const handleSelectPlanForProposal = (planId: PlanId) => {
    setSelectedProjectType(mapPlanToProjectType(planId));
    setSelectedService(null);
    setSelectedProject(null);
    scrollToSection('#contact');
  };

  const handleRequestFromProject = (projectType: string) => {
    setSelectedProjectType(projectType);
    setSelectedProject(null);
    scrollToSection('#contact');
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F5F0E8] text-[#111111]">
        <Navbar onNavigateContact={() => scrollToSection('#contact')} />

        <main>
          <HeroSection
            onExploreProjects={() => scrollToSection('#portfolio')}
            onStartProject={() => scrollToSection('#contact')}
          />

          <ExperienceSection onAboutClick={() => scrollToSection('#team')} />

          <MethodSection />

          <ServicesSection onSelectService={setSelectedService} />

          <PortfolioSection onSelectProject={setSelectedProject} />

          <DifferentialsAndTeamSection />

          <PlansAndProofSection onRequestProposal={handleSelectPlanForProposal} />

          <FaqAndContactSection
            selectedProjectType={selectedProjectType}
            onStartProjectCta={() => scrollToSection('#contact')}
          />
        </main>

        <Footer />

        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
          onRequestConsultation={handleRequestFromProject}
        />

        <ServiceModal
          service={selectedService}
          onClose={() => setSelectedService(null)}
          onSelectPlan={handleSelectPlanForProposal}
        />
      </div>
    </MotionConfig>
  );
}
