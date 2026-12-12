import { useEffect } from 'react';
import { ArrowUpRight, Check, X } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import type { PlanId, ProjectItem, ServiceItem } from '../data/atelierData';
import { ArchitecturalImage } from './ArchitecturalImage';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onRequestConsultation: (projectType: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onRequestConsultation,
}: ProjectModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/80 p-4 backdrop-blur-sm md:p-8"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-[#F5F0E8] text-[#111111]"
          >
            <button
              type="button"
              aria-label="Fechar detalhes do projeto"
              onClick={onClose}
              className="absolute top-4 right-4 z-10 flex h-11 w-11 items-center justify-center bg-[#111111] text-[#FFFFFF] transition-colors hover:bg-[#2B2926] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="aspect-[16/9] max-h-[38vh] w-full overflow-hidden bg-[#111111]">
              <ArchitecturalImage
                src={project.image}
                alt={project.imageAlt}
                fallbackLabel={project.name}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6 md:p-8">
              <div className="flex flex-wrap items-center gap-3 text-xs tracking-[0.18em] uppercase text-[#77736C]">
                <span>{project.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{project.locationLabel}</span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 font-display text-3xl font-normal text-[#111111] md:text-5xl"
              >
                {project.index} — {project.name}
              </h3>

              <p className="mt-4 text-sm leading-relaxed text-[#77736C] md:text-base">
                {project.monographSummary}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 border-y border-[#111111]/12 py-6 sm:grid-cols-3">
                <div>
                  <p className="text-xs tracking-[0.14em] uppercase text-[#77736C]">
                    Área Estimada
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#111111]">
                    {project.specifications.area}
                  </p>
                </div>
                <div>
                  <p className="text-xs tracking-[0.14em] uppercase text-[#77736C]">Partido</p>
                  <p className="mt-1.5 text-sm font-medium text-[#111111]">
                    {project.specifications.concept}
                  </p>
                </div>
                <div>
                  <p className="text-xs tracking-[0.14em] uppercase text-[#77736C]">
                    Materialidade
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-[#111111]">
                    {project.specifications.materials.join(' · ')}
                  </p>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
                <span className="text-xs text-[#77736C]">
                  Estudo conceitual fictício para demonstração de portfólio.
                </span>
                <button
                  type="button"
                  onClick={() => onRequestConsultation('Arquitetura Completa')}
                  className="inline-flex items-center gap-2 bg-[#111111] px-6 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-[#FFFFFF] transition-colors hover:bg-[#2B2926] cursor-pointer"
                >
                  <span>Solicitar Proposta Similar</span>
                  <ArrowUpRight className="h-4 w-4 text-[#B9A58B]" aria-hidden="true" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
  onSelectPlan: (planId: PlanId) => void;
}

export function ServiceModal({ service, onClose, onSelectPlan }: ServiceModalProps) {
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (!service) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [service, onClose]);

  return (
    <AnimatePresence>
      {service && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-modal-title"
          initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111111]/80 p-4 backdrop-blur-sm md:p-8"
        >
          <motion.div
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto bg-[#FFFFFF] p-7 text-[#111111] md:p-10"
          >
            <button
              type="button"
              aria-label="Fechar detalhes do serviço"
              onClick={onClose}
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center border border-[#111111]/15 text-[#111111] transition-colors hover:bg-[#111111] hover:text-[#FFFFFF] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            <p className="text-xs tracking-[0.18em] uppercase text-[#B9A58B]">
              {service.number} · {service.tagline}
            </p>
            <h3
              id="service-modal-title"
              className="mt-3 font-display text-3xl font-normal text-[#111111] md:text-4xl"
            >
              {service.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#77736C] md:text-base">
              {service.description}
            </p>

            <div className="mt-7 border-t border-[#111111]/12 pt-6">
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#111111]">
                Entregáveis Incluídos
              </p>
              <ul className="mt-4 space-y-3">
                {service.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#111111]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#B9A58B]" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 bg-[#F5F0E8] p-4 text-xs leading-relaxed text-[#77736C]">
              <strong className="uppercase tracking-[0.12em] text-[#111111]">Indicado para: </strong>
              {service.idealFor}
            </div>

            <div className="mt-8 flex justify-end">
              <button
                type="button"
                onClick={() => onSelectPlan(service.mappedPlanId)}
                className="inline-flex items-center gap-2 bg-[#111111] px-7 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-[#FFFFFF] transition-colors hover:bg-[#2B2926] cursor-pointer"
              >
                <span>Solicitar Proposta</span>
                <ArrowUpRight className="h-4 w-4 text-[#B9A58B]" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
