import { ArrowUpRight } from 'lucide-react';
import { SERVICES, type ServiceItem } from '../data/atelierData';
import { ArchitecturalImage } from './ArchitecturalImage';
import { Reveal } from './Reveal';

interface ServicesSectionProps {
  onSelectService: (service: ServiceItem) => void;
}

export function ServicesSection({ onSelectService }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-[#F5F0E8] py-24 md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="flex flex-col justify-between gap-6 border-b border-[#111111]/12 pb-10 md:flex-row md:items-end">
          <Reveal>
            <p className="text-xs tracking-[0.22em] uppercase text-[#77736C]">
              Serviços · Disciplinas Integradas
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="mt-4 font-display text-4xl leading-[1.06] font-normal text-[#111111] md:text-6xl"
            >
              Projetado em Torno da Sua Visão.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="max-w-md">
            <p className="text-sm leading-relaxed text-[#77736C]">
              Atuamos de forma modular ou integrada — da concepção arquitetônica aos interiores e à
              coordenação de execução.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {SERVICES.map((service, index) => (
            <Reveal key={service.id} delay={index * 0.08} className="flex">
              <article className="group flex w-full flex-col justify-between border border-[#111111]/12 bg-[#FFFFFF] transition-colors duration-300 hover:border-[#111111]/35">
                <div>
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#111111]">
                    <ArchitecturalImage
                      src={service.image}
                      alt={service.imageAlt}
                      fallbackLabel={service.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>

                  <div className="p-7 md:p-8">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tracking-[0.16em] uppercase text-[#77736C]">
                      <span className="tabular-nums shrink-0 text-[#B9A58B]">{service.number}</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.tagline}</span>
                    </div>

                    <h3 className="mt-4 font-display text-3xl font-normal text-[#111111]">
                      {service.number}. {service.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-[#77736C]">
                      {service.description}
                    </p>
                  </div>
                </div>

                <div className="border-t border-[#111111]/10 px-7 py-5 md:px-8">
                  <button
                    type="button"
                    onClick={() => onSelectService(service)}
                    className="inline-flex w-full items-center justify-between text-xs font-medium tracking-[0.18em] uppercase text-[#111111] transition-colors hover:text-[#77736C] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9A58B]"
                  >
                    <span>EXPLORAR SERVIÇO</span>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#B9A58B] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
