import { useRef } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react';
import { HERO_IMAGE } from '../data/atelierData';
import { ArchitecturalImage } from './ArchitecturalImage';

interface HeroSectionProps {
  onExploreProjects: () => void;
  onStartProject: () => void;
}

export function HeroSection({ onExploreProjects, onStartProject }: HeroSectionProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', prefersReducedMotion ? '0%' : '14%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, prefersReducedMotion ? 1 : 0.3]);

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative flex min-h-screen w-full items-end overflow-hidden bg-[#111111] text-[#FFFFFF]"
    >
      {/* Parallax Architectural Photography */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 -top-6 -bottom-16 will-change-transform"
      >
        <ArchitecturalImage
          src={HERO_IMAGE}
          alt="Residência contemporânea de luxo projetada com concreto aparente, vidro e curvas orgânicas integrada à paisagem costeira"
          loading="eager"
          fallbackLabel="ATELIER NÓRDI · RESIDENCE"
          className="h-full w-full object-cover object-center"
        />
      </motion.div>

      {/* Measured Scrim for 4.5:1+ Legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/45 to-[#111111]/40"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#111111]/65 via-transparent to-transparent"
      />

      {/* Editorial Hero Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pt-32 pb-14 md:px-12 md:pb-20"
      >
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-9">
            <div className="mb-5 flex flex-wrap items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#B9A58B]">
              <span>ATELIER NÓRDI</span>
              <span aria-hidden="true">·</span>
              <span>Arquitetura Além das Expectativas</span>
            </div>

            <h1
              style={{ textWrap: 'balance' }}
              className="font-display text-[clamp(2.5rem,5.4vw,5rem)] font-normal leading-[0.98] tracking-[-0.02em] text-[#FFFFFF]"
            >
              PROJETADO PARA INSPIRAR.
              <br />
              CONSTRUÍDO PARA DURAR.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F5F0E8]/90 md:text-lg">
              Arquitetura contemporânea, interiores exclusivos e construções pensadas para
              transformar a maneira como você vive.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onExploreProjects}
                className="inline-flex items-center gap-2.5 bg-[#F5F0E8] px-7 py-4 text-xs font-medium tracking-[0.16em] uppercase text-[#111111] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#B9A58B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9A58B]"
              >
                <span>EXPLORAR PROJETOS</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={onStartProject}
                className="inline-flex items-center gap-2 border border-[#FFFFFF]/55 bg-[#111111]/35 px-7 py-4 text-xs font-medium tracking-[0.16em] uppercase text-[#FFFFFF] backdrop-blur-sm whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#FFFFFF] hover:bg-[#FFFFFF]/15 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9A58B]"
              >
                <span>INICIAR SEU PROJETO</span>
              </button>
            </div>
          </div>

          {/* Discreet Editorial Scroll Indicator */}
          <div className="hidden lg:flex lg:col-span-3 lg:flex-col lg:items-end lg:justify-end">
            <a
              href="#experience"
              onClick={(e) => {
                e.preventDefault();
                document
                  .querySelector('#experience')
                  ?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
              }}
              aria-label="Rolar para a seção Excelência do Estúdio"
              className="group flex flex-col items-end gap-3 text-right text-xs tracking-[0.2em] uppercase text-[#F5F0E8]/80 transition-colors hover:text-[#B9A58B]"
            >
              <span>Rolar · Manifesto</span>
              <span className="flex h-12 w-12 items-center justify-center border border-[#FFFFFF]/30 transition-colors group-hover:border-[#B9A58B]">
                <ArrowDown
                  className={`h-4 w-4 ${prefersReducedMotion ? '' : 'animate-bounce'}`}
                  aria-hidden="true"
                />
              </span>
            </a>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
