import { ArrowRight } from 'lucide-react';
import { EXPERIENCE_PILLARS, INTERIOR_LIVING_IMAGE } from '../data/atelierData';
import { ArchitecturalImage } from './ArchitecturalImage';
import { Reveal } from './Reveal';

interface ExperienceSectionProps {
  onAboutClick: () => void;
}

export function ExperienceSection({ onAboutClick }: ExperienceSectionProps) {
  return (
    <section id="experience" className="bg-[#FFFFFF] py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <Reveal className="mx-auto max-w-4xl text-center">
          <p className="text-xs tracking-[0.22em] uppercase text-[#77736C]">
            Excelência em Experiência · O Estúdio
          </p>
          <h2
            style={{ textWrap: 'balance' }}
            className="mt-4 font-display text-4xl leading-[1.06] font-normal tracking-[-0.01em] text-[#111111] md:text-6xl"
          >
            Arquitetura Que Vai Além do Desenho.
          </h2>
        </Reveal>

        <div className="mt-16 grid grid-cols-1 items-stretch gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Studio Concept & ABOUT US */}
          <Reveal delay={0.05} className="flex flex-col justify-between lg:col-span-4">
            <div>
              <div className="mb-8 h-px w-16 bg-[#B9A58B]" aria-hidden="true" />
              <p className="text-lg leading-relaxed text-[#111111] font-light">
                O ATELIER NÓRDI nasce da convergência entre rigor técnico, sensibilidade material e
                permanência estética. Projetamos residências que respeitam a topografia, a luz
                natural e o silêncio dos espaços bem resolvidos.
              </p>
              <p className="mt-5 text-sm leading-relaxed text-[#77736C]">
                Cada traço é pensado como arquitetura habitável: volumes honestos em concreto, pedra
                e madeira que acolhem o cotidiano com elegância atemporal.
              </p>
            </div>

            <div className="mt-10 border-t border-[#111111]/12 pt-6">
              <button
                type="button"
                onClick={onAboutClick}
                className="group inline-flex items-center gap-3 text-xs font-medium tracking-[0.18em] uppercase text-[#111111] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9A58B]"
              >
                <span className="editorial-underline">SOBRE NÓS</span>
                <ArrowRight
                  className="h-4 w-4 text-[#B9A58B] transition-transform duration-200 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </button>
              <p className="mt-2 text-xs text-[#77736C]">
                Arquitetura Residencial · Interiores · Direção de Obra
              </p>
            </div>
          </Reveal>

          {/* Column 2: Vertical Architectural Photography */}
          <Reveal delay={0.12} className="lg:col-span-4">
            <div className="relative h-full min-h-[420px] overflow-hidden bg-[#F5F0E8]">
              <ArchitecturalImage
                src={INTERIOR_LIVING_IMAGE}
                alt="Ambiente interno residencial contemporâneo com paredes em concreto aparente, vigas de madeira e luz natural"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
              <div className="pointer-events-none absolute inset-4 border border-[#FFFFFF]/35" />
            </div>
          </Reveal>

          {/* Column 3: Three Editorial Pillars */}
          <Reveal delay={0.18} className="flex flex-col justify-between lg:col-span-4">
            <div className="divide-y divide-[#111111]/12 border-y border-[#111111]/12">
              {EXPERIENCE_PILLARS.map((pillar, index) => (
                <div key={pillar.title} className="py-7 first:pt-6 last:pb-6">
                  <div className="flex items-baseline justify-between gap-4">
                    <h3 className="font-display text-2xl font-medium text-[#111111]">
                      {pillar.title}
                    </h3>
                    <span className="text-xs tracking-[0.18em] text-[#B9A58B] tabular-nums">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#77736C]">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-8 flex items-center justify-between text-xs tracking-[0.16em] uppercase text-[#77736C]">
              <span>Proporção &amp; Materialidade</span>
              <span className="tabular-nums">01 — 03</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
