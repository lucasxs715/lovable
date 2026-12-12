import {
  ARCHITECTURAL_DETAILS_IMAGE,
  DIFFERENTIALS,
  TEAM_MEMBERS,
  type TeamMember,
} from '../data/atelierData';
import { ArchitecturalImage } from './ArchitecturalImage';
import { Reveal } from './Reveal';

function TeamPortraitSvg({ member }: { member: TeamMember }) {
  return (
    <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#111111]/10 bg-[#EDE6DA]">
      <svg
        viewBox="0 0 300 400"
        className="h-full w-full"
        role="img"
        aria-label={`Retrato editorial ilustrado de ${member.name}, ${member.role} (personagem fictício)`}
      >
        {/* Neutral Architectural Studio Backdrop */}
        <rect width="300" height="400" fill="#EDE6DA" />
        <rect x="20" y="20" width="260" height="360" fill="none" stroke="#B9A58B" strokeWidth="0.75" strokeOpacity="0.6" />
        <line x1="20" y1="315" x2="280" y2="315" stroke="#111111" strokeOpacity="0.12" strokeWidth="0.75" />

        {/* Architectural Composition Variations per Team Member */}
        {member.portraitVariant === 'gabriel' && (
          <g stroke="#111111" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <rect x="95" y="65" width="110" height="165" stroke="#B9A58B" strokeWidth="0.8" />
            <path d="M90 315 C95 258, 120 240, 150 240 C180 240, 205 258, 210 315" strokeWidth="1.6" fill="#F5F0E8" />
            <path d="M135 240 L135 215 M165 240 L165 215" strokeWidth="1.4" />
            <ellipse cx="150" cy="170" rx="33" ry="44" strokeWidth="1.6" fill="#F5F0E8" />
            <path d="M118 156 C120 124, 180 124, 182 156 C172 144, 128 144, 118 156 Z" fill="#111111" strokeWidth="1" />
            <rect x="128" y="162" width="17" height="11" rx="2" strokeWidth="1.1" />
            <rect x="155" y="162" width="17" height="11" rx="2" strokeWidth="1.1" />
            <line x1="145" y1="167" x2="155" y2="167" strokeWidth="1" />
            <path d="M141 191 Q150 196 159 191" strokeWidth="1.1" />
          </g>
        )}

        {member.portraitVariant === 'helena' && (
          <g stroke="#111111" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="150" cy="175" r="78" stroke="#B9A58B" strokeWidth="0.8" />
            <path d="M92 315 C98 258, 122 242, 150 242 C178 242, 202 258, 208 315" strokeWidth="1.6" fill="#F5F0E8" />
            <path d="M114 155 C112 114, 188 114, 186 155 L190 220 L110 220 Z" fill="#111111" strokeWidth="1" />
            <ellipse cx="150" cy="172" rx="31" ry="42" strokeWidth="1.6" fill="#F5F0E8" />
            <path d="M120 156 C135 138, 165 138, 180 156" strokeWidth="1.4" />
            <path d="M135 168 L143 168 M157 168 L165 168" strokeWidth="1.2" />
            <path d="M142 192 Q150 197 158 192" strokeWidth="1.1" />
          </g>
        )}

        {member.portraitVariant === 'rafael' && (
          <g stroke="#111111" fill="none" strokeLinecap="round" strokeLinejoin="round">
            <line x1="65" y1="90" x2="235" y2="90" stroke="#B9A58B" strokeWidth="0.8" />
            <line x1="150" y1="55" x2="150" y2="290" stroke="#B9A58B" strokeWidth="0.6" strokeDasharray="3 4" />
            <path d="M88 315 C94 256, 118 238, 150 238 C182 238, 206 256, 212 315" strokeWidth="1.6" fill="#F5F0E8" />
            <path d="M126 244 L150 264 L174 244" strokeWidth="1.2" />
            <ellipse cx="150" cy="168" rx="32" ry="43" strokeWidth="1.6" fill="#F5F0E8" />
            <path d="M118 158 C118 122, 182 118, 184 156 C170 140, 134 140, 118 158 Z" fill="#111111" strokeWidth="1" />
            <path d="M134 166 L142 166 M158 166 L166 166" strokeWidth="1.2" />
            <path d="M141 190 Q150 195 159 190" strokeWidth="1.1" />
          </g>
        )}

        <text
          x="36"
          y="352"
          fill="#77736C"
          fontSize="10"
          letterSpacing="3"
          fontFamily="Manrope, sans-serif"
        >
          ATELIER NÓRDI · {member.monogram}
        </text>
      </svg>
    </div>
  );
}

export function DifferentialsAndTeamSection() {
  return (
    <>
      {/* Section 9: Differentials */}
      <section id="differentials" className="bg-[#F5F0E8] py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:items-start">
            <Reveal className="lg:col-span-5">
              <p className="text-xs tracking-[0.22em] uppercase text-[#77736C]">
                Diferenciais · Padrão Construtivo
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="mt-4 font-display text-4xl leading-[1.06] font-normal text-[#111111] md:text-6xl"
              >
                Mais do Que Arquitetura.
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-[#77736C] md:text-base">
                Unimos desenho autoral, planejamento detalhado e acompanhamento próximo para
                transformar complexidade construtiva em serenidade.
              </p>

              <div className="mt-10 overflow-hidden border border-[#111111]/12 bg-[#111111]">
                <div className="aspect-[16/10] w-full overflow-hidden">
                  <ArchitecturalImage
                    src={ARCHITECTURAL_DETAILS_IMAGE}
                    alt="Detalhe arquitetônico de encontro entre pedra travertino, madeira nogueira, concreto e iluminação linear"
                    fallbackLabel="ATELIER NÓRDI"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                </div>
                <div className="flex items-center justify-between px-5 py-3.5 text-xs tracking-[0.16em] uppercase text-[#B9A58B]">
                  <span>Materialidade &amp; Precisão</span>
                  <span>Padrão Editorial</span>
                </div>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-7">
              {DIFFERENTIALS.map((item, idx) => (
                <Reveal key={item.number} delay={idx * 0.05}>
                  <div className="h-full border-t border-[#111111]/20 pt-6">
                    <div className="flex items-center justify-between">
                      <span className="font-display text-2xl text-[#B9A58B] tabular-nums">
                        {item.number}
                      </span>
                      <span className="h-px w-8 bg-[#111111]/20" aria-hidden="true" />
                    </div>
                    <h3 className="mt-4 font-display text-2xl font-normal text-[#111111]">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#77736C]">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 10: Team (Clearly Labeled Fictitious & Demonstrative) */}
      <section id="team" className="bg-[#FFFFFF] py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <div className="flex flex-col justify-between gap-6 border-b border-[#111111]/12 pb-10 md:flex-row md:items-end">
            <Reveal>
              <p className="text-xs tracking-[0.22em] uppercase text-[#77736C]">
                Equipe Fictícia · Demonstração de Portfólio
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="mt-4 font-display text-4xl leading-[1.06] font-normal text-[#111111] md:text-6xl"
              >
                Conheça as Mentes Criativas.
              </h2>
            </Reveal>
            <Reveal delay={0.08} className="max-w-md">
              <p className="text-sm leading-relaxed text-[#77736C]">
                Os perfis abaixo são personagens fictícios criados exclusivamente para demonstrar a
                estrutura editorial do estúdio ATELIER NÓRDI.
              </p>
            </Reveal>
          </div>

          <div className="mt-14 grid grid-cols-1 gap-10 md:grid-cols-3">
            {TEAM_MEMBERS.map((member, idx) => (
              <Reveal key={member.id} delay={idx * 0.08}>
                <article className="flex flex-col">
                  {member.portraitImage ? (
                    <div className="relative aspect-[3/4] w-full overflow-hidden border border-[#111111]/10 bg-[#111111]">
                      <ArchitecturalImage
                        src={member.portraitImage}
                        alt={
                          member.portraitAlt ??
                          `Retrato editorial de ${member.name}, ${member.role}`
                        }
                        fallbackLabel={`ATELIER NÓRDI · ${member.monogram}`}
                        className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                      />
                    </div>
                  ) : (
                    <TeamPortraitSvg member={member} />
                  )}
                  <div className="mt-5 flex items-baseline justify-between gap-4 border-b border-[#111111]/12 pb-3">
                    <h3 className="font-display text-2xl font-normal text-[#111111]">
                      {member.name}
                    </h3>
                    <span className="text-xs tracking-[0.14em] uppercase text-[#B9A58B]">
                      {member.role}
                    </span>
                  </div>
                  <p className="mt-3 text-xs tracking-[0.12em] uppercase text-[#77736C]">
                    {member.focus}
                  </p>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#77736C]">{member.bio}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
