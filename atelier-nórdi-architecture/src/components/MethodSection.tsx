import { useState } from 'react';
import { METHOD_STAGES, type MethodStage } from '../data/atelierData';
import { Reveal } from './Reveal';

function MethodBlueprintGraphic({ activeStage }: { activeStage: MethodStage }) {
  return (
    <div className="relative flex aspect-[4/3] w-full flex-col justify-between border border-[#FFFFFF]/15 bg-[#181715] p-6 md:p-8">
      <div className="flex items-center justify-between text-xs tracking-[0.18em] uppercase text-[#B9A58B]">
        <span>Prancha Técnica · Fase {activeStage.step}</span>
        <span className="tabular-nums">{activeStage.subtitle}</span>
      </div>

      <div className="my-6 flex flex-1 items-center justify-center">
        <svg
          viewBox="0 0 360 200"
          className="h-full max-h-48 w-full"
          fill="none"
          aria-hidden="true"
        >
          {/* Architectural Grid Axis */}
          <line x1="20" y1="170" x2="340" y2="170" stroke="#77736C" strokeOpacity="0.35" strokeWidth="1" />
          <line x1="60" y1="20" x2="60" y2="180" stroke="#77736C" strokeOpacity="0.25" strokeDasharray="3 4" />
          <line x1="300" y1="20" x2="300" y2="180" stroke="#77736C" strokeOpacity="0.25" strokeDasharray="3 4" />

          {activeStage.id === 'discovery' && (
            <g>
              <path
                d="M35 148 C 95 110, 150 155, 215 118 C 260 92, 305 115, 330 98"
                stroke="#B9A58B"
                strokeWidth="1.5"
              />
              <path
                d="M35 162 C 110 130, 175 165, 240 138 C 280 122, 310 135, 330 128"
                stroke="#F5F0E8"
                strokeOpacity="0.45"
                strokeWidth="1"
              />
              <circle cx="180" cy="86" r="24" stroke="#F5F0E8" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="180" y1="45" x2="180" y2="128" stroke="#B9A58B" strokeWidth="0.8" />
              <line x1="140" y1="86" x2="220" y2="86" stroke="#B9A58B" strokeWidth="0.8" />
            </g>
          )}

          {activeStage.id === 'concept' && (
            <g>
              <rect x="75" y="76" width="210" height="72" stroke="#F5F0E8" strokeWidth="1.4" />
              <rect x="115" y="48" width="145" height="28" stroke="#B9A58B" strokeWidth="1.2" />
              <line x1="55" y1="76" x2="310" y2="76" stroke="#B9A58B" strokeWidth="1.5" />
              <line x1="115" y1="148" x2="115" y2="170" stroke="#F5F0E8" strokeWidth="1" />
              <line x1="260" y1="148" x2="260" y2="170" stroke="#F5F0E8" strokeWidth="1" />
            </g>
          )}

          {activeStage.id === 'development' && (
            <g>
              <rect x="65" y="52" width="230" height="118" stroke="#F5F0E8" strokeWidth="1.2" />
              <line x1="65" y1="92" x2="295" y2="92" stroke="#B9A58B" strokeWidth="1" />
              <line x1="155" y1="52" x2="155" y2="170" stroke="#B9A58B" strokeWidth="1" />
              <line x1="225" y1="92" x2="225" y2="170" stroke="#F5F0E8" strokeOpacity="0.6" strokeWidth="1" />
              <path d="M155 92 A 28 28 0 0 1 183 120" stroke="#B9A58B" strokeWidth="1" />
              <text x="78" y="80" fill="#B9A58B" fontSize="9" letterSpacing="2">
                ESTAR 6.40M
              </text>
              <text x="168" y="80" fill="#F5F0E8" fillOpacity="0.7" fontSize="9" letterSpacing="2">
                PÁTIO
              </text>
            </g>
          )}

          {activeStage.id === 'construction' && (
            <g>
              <polygon points="70,170 70,74 285,74 285,170" stroke="#F5F0E8" strokeWidth="1.5" />
              <rect x="88" y="88" width="90" height="82" fill="#B9A58B" fillOpacity="0.16" stroke="#B9A58B" strokeWidth="1.2" />
              <line x1="196" y1="88" x2="196" y2="170" stroke="#F5F0E8" strokeOpacity="0.7" strokeWidth="1" />
              <line x1="216" y1="88" x2="216" y2="170" stroke="#F5F0E8" strokeOpacity="0.7" strokeWidth="1" />
              <line x1="236" y1="88" x2="236" y2="170" stroke="#F5F0E8" strokeOpacity="0.7" strokeWidth="1" />
              <line x1="50" y1="74" x2="310" y2="74" stroke="#B9A58B" strokeWidth="2" />
            </g>
          )}
        </svg>
      </div>

      <div className="border-t border-[#FFFFFF]/12 pt-4">
        <p className="text-xs tracking-[0.14em] uppercase text-[#B9A58B]">Entregável Principal</p>
        <p className="mt-1 text-sm text-[#F5F0E8]">{activeStage.deliverable}</p>
      </div>
    </div>
  );
}

export function MethodSection() {
  const [activeId, setActiveId] = useState<string>(METHOD_STAGES[0].id);
  const activeStage = METHOD_STAGES.find((stage) => stage.id === activeId) ?? METHOD_STAGES[0];

  return (
    <section id="method" className="bg-[#111111] py-24 text-[#F5F0E8] md:py-32">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-7">
            <p className="text-xs tracking-[0.22em] uppercase text-[#B9A58B]">
              Nosso Método · Processo em 4 Fases
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="mt-4 font-display text-4xl leading-[1.06] font-normal text-[#FFFFFF] md:text-6xl"
            >
              Cada Detalhe Tem um Propósito.
            </h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-5">
            <p className="text-sm leading-relaxed text-[#F5F0E8]/75 md:text-base">
              Conduzimos cada projeto por um fluxo sequencial transparente, eliminando improvisos
              entre a primeira conversa, o desenho executivo e o canteiro de obras.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Interactive Stage List */}
          <div className="divide-y divide-[#FFFFFF]/12 border-y border-[#FFFFFF]/12 lg:col-span-7">
            {METHOD_STAGES.map((stage) => {
              const isActive = stage.id === activeStage.id;
              return (
                <button
                  key={stage.id}
                  type="button"
                  onClick={() => setActiveId(stage.id)}
                  aria-pressed={isActive}
                  className={`group flex w-full flex-col gap-3 py-7 text-left transition-colors duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9A58B] md:flex-row md:items-baseline md:gap-8 ${
                    isActive ? 'bg-[#FFFFFF]/[0.03] px-4 -mx-4' : 'hover:bg-[#FFFFFF]/[0.02] px-4 -mx-4'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`font-display text-4xl md:text-5xl tabular-nums transition-colors ${
                      isActive ? 'text-[#B9A58B]' : 'text-[#77736C] group-hover:text-[#F5F0E8]'
                    }`}
                  >
                    {stage.step}
                  </span>

                  <div className="flex-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl md:text-3xl font-normal text-[#FFFFFF]">
                        <span className="sr-only">{stage.step} — </span>
                        {stage.title}
                      </h3>
                      <span className="text-xs tracking-[0.16em] uppercase text-[#B9A58B]">
                        {stage.subtitle}
                      </span>
                    </div>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#F5F0E8]/75">
                      {stage.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Interactive Architectural Plate Preview */}
          <Reveal delay={0.15} className="lg:sticky lg:top-28 lg:col-span-5">
            <MethodBlueprintGraphic activeStage={activeStage} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
