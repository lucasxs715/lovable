import { Check, Quote } from 'lucide-react';
import {
  PLAN_OPTIONS,
  TESTIMONIAL_EXAMPLES,
  type PlanId,
} from '../data/atelierData';
import { Reveal } from './Reveal';

interface PlansAndProofSectionProps {
  onRequestProposal: (planId: PlanId) => void;
}

export function PlansAndProofSection({ onRequestProposal }: PlansAndProofSectionProps) {
  return (
    <>
      {/* Section 11: Plans & Services */}
      <section id="plans" className="bg-[#F5F0E8] py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="text-xs tracking-[0.22em] uppercase text-[#77736C]">
              Planos &amp; Escopos Demonstrativos
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="mt-4 font-display text-4xl leading-[1.06] font-normal text-[#111111] md:text-6xl"
            >
              Sua Visão. Nossa Experiência.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#77736C] md:text-base">
              Modelos demonstrativos de contratação. Cada proposta é dimensionada sob medida após
              análise do terreno, metragem e programa de necessidades.
            </p>
          </Reveal>

          <div className="mt-16 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-3">
            {PLAN_OPTIONS.map((plan, idx) => {
              const isHighlighted = plan.highlighted;

              return (
                <Reveal key={plan.id} delay={idx * 0.08} className="flex">
                  <article
                    className={`flex w-full flex-col justify-between p-8 md:p-10 transition-colors ${
                      isHighlighted
                        ? 'border border-[#111111] bg-[#111111] text-[#F5F0E8]'
                        : 'border border-[#111111]/15 bg-[#FFFFFF] text-[#111111]'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between gap-2 text-xs tracking-[0.18em] uppercase">
                        <span className={isHighlighted ? 'text-[#B9A58B]' : 'text-[#77736C]'}>
                          {plan.subtitle}
                        </span>
                        {plan.recommendedLabel && (
                          <span className="text-[#B9A58B]">{plan.recommendedLabel}</span>
                        )}
                      </div>

                      <h3
                        className={`mt-4 font-display text-3xl font-normal tracking-[0.04em] ${
                          isHighlighted ? 'text-[#FFFFFF]' : 'text-[#111111]'
                        }`}
                      >
                        {plan.name}
                      </h3>

                      <p
                        className={`mt-3 text-sm leading-relaxed ${
                          isHighlighted ? 'text-[#F5F0E8]/75' : 'text-[#77736C]'
                        }`}
                      >
                        {plan.scopeSummary}
                      </p>

                      <div
                        className={`my-7 h-px w-full ${
                          isHighlighted ? 'bg-[#FFFFFF]/15' : 'bg-[#111111]/12'
                        }`}
                        aria-hidden="true"
                      />

                      <ul className="space-y-4">
                        {plan.items.map((item) => (
                          <li key={item} className="flex items-start gap-3 text-sm">
                            <Check
                              className="mt-0.5 h-4 w-4 shrink-0 text-[#B9A58B]"
                              aria-hidden="true"
                            />
                            <span className={isHighlighted ? 'text-[#F5F0E8]' : 'text-[#111111]'}>
                              {item}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-10 pt-4">
                      <button
                        type="button"
                        onClick={() => onRequestProposal(plan.id)}
                        className={`w-full px-6 py-4 text-xs font-medium tracking-[0.18em] uppercase transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9A58B] ${
                          isHighlighted
                            ? 'bg-[#B9A58B] text-[#111111] hover:bg-[#F5F0E8]'
                            : 'border border-[#111111] bg-transparent text-[#111111] hover:bg-[#111111] hover:text-[#FFFFFF]'
                        }`}
                      >
                        Solicitar Proposta
                      </button>
                      <p
                        className={`mt-3 text-center text-xs ${
                          isHighlighted ? 'text-[#F5F0E8]/60' : 'text-[#77736C]'
                        }`}
                      >
                        Orçamento personalizado sob consulta
                      </p>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 12: Social Proof Area (Clearly Marked Demonstrative) */}
      <section id="social-proof" className="bg-[#FFFFFF] py-24 md:py-28">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-[#111111]/12 pb-10 md:flex-row md:items-end">
            <Reveal>
              <p className="text-xs tracking-[0.22em] uppercase text-[#77736C]">
                Área de Depoimentos · Exemplos Demonstrativos
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="mt-4 font-display text-4xl leading-[1.06] font-normal text-[#111111] md:text-5xl"
              >
                Construído Sobre Confiança e Atenção aos Detalhes.
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="max-w-md">
              <p className="text-xs leading-relaxed text-[#77736C]">
                Estrutura preparada para receber avaliações reais de clientes. Os textos abaixo são
                exemplos ilustrativos de portfólio, sem vínculos com clientes reais ou prêmios.
              </p>
            </Reveal>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3">
            {TESTIMONIAL_EXAMPLES.map((example, idx) => (
              <Reveal key={example.id} delay={idx * 0.07}>
                <blockquote className="flex h-full flex-col justify-between border border-[#111111]/12 bg-[#F5F0E8]/55 p-8">
                  <div>
                    <Quote className="h-5 w-5 text-[#B9A58B]" aria-hidden="true" />
                    <p className="mt-5 font-display text-2xl leading-snug font-normal text-[#111111]">
                      &ldquo;{example.quote}&rdquo;
                    </p>
                  </div>
                  <footer className="mt-8 border-t border-[#111111]/12 pt-4">
                    <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#111111]">
                      {example.authorLabel}
                    </p>
                    <p className="mt-1 text-xs text-[#77736C]">{example.contextLabel}</p>
                  </footer>
                </blockquote>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
