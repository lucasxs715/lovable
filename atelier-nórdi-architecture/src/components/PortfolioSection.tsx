import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  PORTFOLIO_PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/atelierData';
import { filterProjects } from '../utils/studioLogic';
import { ArchitecturalImage } from './ArchitecturalImage';
import { Reveal } from './Reveal';

interface PortfolioSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_OPTIONS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'Todos' },
  { id: 'architecture', label: 'Arquitetura' },
  { id: 'interiors', label: 'Interiores' },
  { id: 'full-build', label: 'Projeto Completo' },
];

export function PortfolioSection({ onSelectProject }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const visibleProjects = filterProjects(PORTFOLIO_PROJECTS, activeCategory);

  return (
    <section id="portfolio" className="bg-[#FFFFFF] py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="flex flex-col justify-between gap-8 border-b border-[#111111]/12 pb-10 lg:flex-row lg:items-end">
          <Reveal>
            <p className="text-xs tracking-[0.22em] uppercase text-[#77736C]">
              Portfólio Demonstrativo · Projetos Fictícios
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="mt-4 font-display text-4xl leading-[1.06] font-normal text-[#111111] md:text-6xl"
            >
              Espaços Que Contam Histórias.
            </h2>
          </Reveal>

          <Reveal delay={0.08} className="flex flex-col items-start gap-4 lg:items-end">
            <p className="max-w-md text-xs leading-relaxed text-[#77736C] lg:text-right">
              Estudos conceituais criados exclusivamente para demonstrar a linguagem arquitetônica e
              editorial do portfólio ATELIER NÓRDI.
            </p>

            {/* Interactive Segmented Filter Controls */}
            <div
              role="group"
              aria-label="Filtrar projetos por disciplina"
              className="flex flex-wrap items-center gap-1 border border-[#111111]/15 bg-[#F5F0E8] p-1"
            >
              {FILTER_OPTIONS.map((option) => {
                const isSelected = activeCategory === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setActiveCategory(option.id)}
                    aria-pressed={isSelected}
                    className={`px-3.5 py-2 text-xs font-medium tracking-[0.12em] uppercase whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#111111] text-[#FFFFFF]'
                        : 'text-[#77736C] hover:text-[#111111]'
                    }`}
                  >
                    {option.label}
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        {/* Asymmetrical Editorial Portfolio Grid */}
        <div className="mt-14 grid grid-cols-1 gap-x-8 gap-y-14 md:grid-cols-12">
          {visibleProjects.map((project, index) => {
            const spanClass =
              visibleProjects.length === 1
                ? 'md:col-span-12'
                : project.aspectClass;

            return (
              <Reveal key={project.id} delay={index * 0.06} className={spanClass}>
                <article className="group flex h-full flex-col justify-between">
                  <div>
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F5F0E8]">
                      <ArchitecturalImage
                        src={project.image}
                        alt={project.imageAlt}
                        fallbackLabel={project.name}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                      />
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111111]/55 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                      <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                        <span className="text-xs tracking-[0.18em] uppercase text-[#FFFFFF]">
                          {project.specifications.area}
                        </span>
                        <span className="inline-flex h-9 w-9 items-center justify-center bg-[#FFFFFF] text-[#111111]">
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-xs tracking-[0.16em] uppercase text-[#77736C]">
                      <span>{project.categoryLabel}</span>
                      <span className="tabular-nums">{project.index}</span>
                    </div>

                    <h3 className="mt-2 font-display text-3xl font-normal text-[#111111] md:text-4xl">
                      {project.index} — {project.name}
                    </h3>

                    <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#77736C]">
                      {project.shortDescription}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-[#111111]/12 pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectProject(project)}
                      className="inline-flex items-center gap-2 text-xs font-medium tracking-[0.18em] uppercase text-[#111111] transition-colors hover:text-[#77736C] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9A58B]"
                    >
                      <span className="editorial-underline">Explorar Projeto</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#B9A58B]" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
