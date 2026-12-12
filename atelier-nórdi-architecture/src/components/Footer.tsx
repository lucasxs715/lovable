import { DEMO_CONTACT_INFO, NAV_LINKS, SERVICES } from '../data/atelierData';

export function Footer() {
  return (
    <footer className="bg-[#111111] pt-20 pb-10 text-[#F5F0E8]">
      <div className="mx-auto max-w-[1440px] px-6 md:px-12">
        <div className="grid grid-cols-1 gap-12 border-b border-[#FFFFFF]/12 pb-16 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#hero"
              className="font-display text-2xl tracking-[0.2em] uppercase text-[#FFFFFF]"
            >
              ATELIER NÓRDI
            </a>
            <p className="mt-3 text-xs tracking-[0.18em] uppercase text-[#B9A58B]">
              Arquitetura Além das Expectativas.
            </p>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#F5F0E8]/70">
              Estúdio fictício de arquitetura contemporânea, interiores e construção residencial de
              alto padrão criado para demonstração de portfólio digital.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-medium tracking-[0.18em] uppercase text-[#B9A58B]">
              Navegação
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#F5F0E8]/80">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="transition-colors hover:text-[#B9A58B]">
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#faq" className="transition-colors hover:text-[#B9A58B]">
                  FAQ
                </a>
              </li>
            </ul>
          </div>

          {/* Services Column */}
          <div className="md:col-span-2">
            <h3 className="text-xs font-medium tracking-[0.18em] uppercase text-[#B9A58B]">
              Serviços
            </h3>
            <ul className="mt-5 space-y-3 text-sm text-[#F5F0E8]/80">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <a href="#services" className="transition-colors hover:text-[#B9A58B]">
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Demo Social Column */}
          <div className="md:col-span-3">
            <h3 className="text-xs font-medium tracking-[0.18em] uppercase text-[#B9A58B]">
              Contato Demonstrativo
            </h3>
            <div className="mt-5 space-y-2.5 text-sm text-[#F5F0E8]/80">
              <p>{DEMO_CONTACT_INFO.email}</p>
              <p>{DEMO_CONTACT_INFO.phone}</p>
              <p className="text-xs text-[#F5F0E8]/55">{DEMO_CONTACT_INFO.hours}</p>
            </div>
            <div className="mt-6 flex flex-wrap items-center gap-4 text-xs tracking-[0.14em] uppercase text-[#B9A58B]">
              <a href="#contact" className="editorial-underline">
                Instagram (Demo)
              </a>
              <span aria-hidden="true">·</span>
              <a href="#contact" className="editorial-underline">
                Behance (Demo)
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col items-start justify-between gap-4 pt-8 text-xs text-[#F5F0E8]/55 sm:flex-row sm:items-center">
          <p>© 2026 ATELIER NÓRDI · Projeto Demonstrativo de Portfólio.</p>
          <p>Conteúdo, equipe e projetos meramente ilustrativos.</p>
        </div>
      </div>
    </footer>
  );
}
