import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, ChevronDown, Info, Mail, MapPin, Phone } from 'lucide-react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  DEMO_CONTACT_INFO,
  FAQ_ITEMS,
  FINAL_CTA_IMAGE,
  PROJECT_TYPE_OPTIONS,
} from '../data/atelierData';
import {
  hasFormErrors,
  toggleFaqItem,
  validateInquiryForm,
  type InquiryFormData,
  type InquiryFormErrors,
} from '../utils/studioLogic';
import { ArchitecturalImage } from './ArchitecturalImage';
import { Reveal } from './Reveal';

interface FaqAndContactSectionProps {
  selectedProjectType: string;
  onStartProjectCta: () => void;
}

export function FaqAndContactSection({
  selectedProjectType,
  onStartProjectCta,
}: FaqAndContactSectionProps) {
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);
  const prefersReducedMotion = useReducedMotion();

  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    email: '',
    phone: '',
    projectType: selectedProjectType || 'Arquitetura Completa',
    description: '',
  });
  const [errors, setErrors] = useState<InquiryFormErrors>({});
  const [submittedPayload, setSubmittedPayload] = useState<InquiryFormData | null>(null);

  useEffect(() => {
    if (selectedProjectType) {
      setFormData((prev) => ({ ...prev, projectType: selectedProjectType }));
    }
  }, [selectedProjectType]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validateInquiryForm(formData);
    setErrors(validationErrors);

    if (!hasFormErrors(validationErrors)) {
      setSubmittedPayload(formData);
    }
  };

  const handleReset = () => {
    setSubmittedPayload(null);
    setErrors({});
    setFormData({
      name: '',
      email: '',
      phone: '',
      projectType: selectedProjectType || 'Arquitetura Completa',
      description: '',
    });
  };

  return (
    <>
      {/* Section 13: FAQ Accordion */}
      <section id="faq" className="bg-[#F5F0E8] py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <p className="text-xs tracking-[0.22em] uppercase text-[#77736C]">
                Dúvidas Frequentes
              </p>
              <h2
                style={{ textWrap: 'balance' }}
                className="mt-4 font-display text-4xl leading-[1.06] font-normal text-[#111111] md:text-5xl"
              >
                Tudo o Que Você Precisa Saber.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#77736C]">
                Esclarecimentos essenciais sobre etapas de desenvolvimento, contratação de
                interiores e acompanhamento técnico.
              </p>
            </Reveal>

            <div className="divide-y divide-[#111111]/15 border-y border-[#111111]/15 lg:col-span-8">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div key={item.id} className="py-5 md:py-6">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${item.id}-panel`}
                      onClick={() => setOpenFaqId((prev) => toggleFaqItem(prev, item.id))}
                      className="flex w-full items-center justify-between gap-6 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9A58B]"
                    >
                      <span className="font-display text-2xl font-normal text-[#111111] md:text-[26px]">
                        {item.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#77736C] transition-transform duration-300 ${
                          isOpen ? 'rotate-180 text-[#111111]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={`${item.id}-panel`}
                          initial={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { opacity: 0, height: 0 }
                          }
                          animate={
                            prefersReducedMotion
                              ? { opacity: 1 }
                              : { opacity: 1, height: 'auto' }
                          }
                          exit={
                            prefersReducedMotion
                              ? { opacity: 0 }
                              : { opacity: 0, height: 0 }
                          }
                          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pt-4 pr-8 text-sm leading-relaxed text-[#77736C] md:text-base">
                            {item.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 14: Final CTA Banner */}
      <section className="relative overflow-hidden bg-[#111111] py-28 text-[#FFFFFF] md:py-36">
        <ArchitecturalImage
          src={FINAL_CTA_IMAGE}
          alt="Residência Aurora iluminada ao anoitecer com piscina de borda infinita e jardim minimalista"
          fallbackLabel="ATELIER NÓRDI"
          className="absolute inset-0 h-full w-full object-cover opacity-55"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#111111]/90 via-[#111111]/65 to-[#111111]/65"
        />

        <div className="relative z-10 mx-auto max-w-[1440px] px-6 text-center md:px-12">
          <Reveal className="mx-auto max-w-3xl">
            <p className="text-xs tracking-[0.24em] uppercase text-[#B9A58B]">
              ATELIER NÓRDI · Próximo Passo
            </p>
            <h2
              style={{ textWrap: 'balance' }}
              className="mt-5 font-display text-4xl leading-[1.04] font-normal text-[#FFFFFF] md:text-6xl"
            >
              O Espaço dos Seus Sonhos Começa Aqui.
            </h2>
            <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-[#F5F0E8]/85">
              Vamos transformar suas ideias em um projeto arquitetônico extraordinário.
            </p>
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={onStartProjectCta}
                className="inline-flex items-center gap-2.5 bg-[#F5F0E8] px-8 py-4 text-xs font-medium tracking-[0.18em] uppercase text-[#111111] transition-colors hover:bg-[#B9A58B] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9A58B]"
              >
                <span>INICIAR SEU PROJETO</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Section 15: Contact & Demonstrative Inquiry Form */}
      <section id="contact" className="bg-[#FFFFFF] py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-12">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
            {/* Left Column: Demonstrative Studio Details */}
            <Reveal className="flex flex-col justify-between lg:col-span-5">
              <div>
                <p className="text-xs tracking-[0.22em] uppercase text-[#77736C]">
                  Contato · Solicitação de Proposta
                </p>
                <h2
                  style={{ textWrap: 'balance' }}
                  className="mt-4 font-display text-4xl leading-[1.06] font-normal text-[#111111] md:text-5xl"
                >
                  Inicie a Conversa Sobre o Seu Projeto.
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#77736C] md:text-base">
                  Compartilhe as características do terreno, localização e escopo desejado para
                  estruturarmos uma proposta sob medida.
                </p>

                <div className="mt-10 space-y-5 border-t border-[#111111]/12 pt-8">
                  <div className="flex items-start gap-3.5 text-sm text-[#111111]">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B9A58B]" aria-hidden="true" />
                    <span>{DEMO_CONTACT_INFO.studioAddress}</span>
                  </div>
                  <div className="flex items-start gap-3.5 text-sm text-[#111111]">
                    <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#B9A58B]" aria-hidden="true" />
                    <span>{DEMO_CONTACT_INFO.email}</span>
                  </div>
                  <div className="flex items-start gap-3.5 text-sm text-[#111111]">
                    <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#B9A58B]" aria-hidden="true" />
                    <span>{DEMO_CONTACT_INFO.phone}</span>
                  </div>
                </div>
              </div>

              <div className="mt-10 border border-[#111111]/12 bg-[#F5F0E8] p-5 text-xs leading-relaxed text-[#77736C]">
                <div className="flex items-center gap-2 font-medium tracking-[0.12em] uppercase text-[#111111]">
                  <Info className="h-4 w-4 text-[#B9A58B]" aria-hidden="true" />
                  <span>Aviso de Demonstração</span>
                </div>
                <p className="mt-2">
                  {DEMO_CONTACT_INFO.notice} Este formulário valida os dados localmente e exibe uma
                  confirmação demonstrativa; para envio real de e-mails, é necessário conectar um
                  serviço de backend.
                </p>
              </div>
            </Reveal>

            {/* Right Column: Validated Form */}
            <Reveal delay={0.1} className="lg:col-span-7">
              {submittedPayload ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="border border-[#111111]/20 bg-[#F5F0E8] p-8 md:p-12"
                >
                  <div className="flex items-center gap-3 text-[#111111]">
                    <CheckCircle2 className="h-6 w-6 text-[#B9A58B]" aria-hidden="true" />
                    <span className="text-xs font-medium tracking-[0.18em] uppercase">
                      Confirmação Demonstrativa
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-3xl font-normal text-[#111111] md:text-4xl">
                    Solicitação registrada em modo demonstrativo.
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#77736C]">
                    Obrigado, <strong className="text-[#111111]">{submittedPayload.name}</strong>.
                    Seus dados foram validados na interface para o escopo{' '}
                    <strong className="text-[#111111]">{submittedPayload.projectType}</strong>.
                  </p>

                  <div className="mt-6 border border-[#111111]/12 bg-[#FFFFFF] p-5 text-xs leading-relaxed text-[#77736C]">
                    <strong className="block tracking-[0.12em] uppercase text-[#111111]">
                      Integração de Backend Pendente
                    </strong>
                    Nenhum dado foi transmitido para um servidor externo. Em ambiente de produção,
                    este envio deve ser conectado ao endpoint ou CRM da agência.
                  </div>

                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-8 border border-[#111111] bg-[#111111] px-7 py-3.5 text-xs font-medium tracking-[0.16em] uppercase text-[#FFFFFF] transition-colors hover:bg-[#2B2926] cursor-pointer"
                  >
                    Nova Solicitação Demonstrativa
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="border border-[#111111]/12 bg-[#F5F0E8]/45 p-7 md:p-10"
                >
                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium tracking-[0.14em] uppercase text-[#111111]"
                      >
                        Nome Completo *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, name: e.target.value }));
                          if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                        }}
                        placeholder="Seu nome"
                        aria-invalid={Boolean(errors.name)}
                        className="mt-2 w-full border border-[#111111]/20 bg-[#FFFFFF] px-4 py-3 text-sm text-[#111111] placeholder:text-[#77736C]/70 focus:border-[#111111] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium tracking-[0.14em] uppercase text-[#111111]"
                      >
                        E-mail *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, email: e.target.value }));
                          if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                        }}
                        placeholder="nome@exemplo.com"
                        aria-invalid={Boolean(errors.email)}
                        className="mt-2 w-full border border-[#111111]/20 bg-[#FFFFFF] px-4 py-3 text-sm text-[#111111] placeholder:text-[#77736C]/70 focus:border-[#111111] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.email}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-xs font-medium tracking-[0.14em] uppercase text-[#111111]"
                      >
                        Telefone
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, phone: e.target.value }));
                          if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                        }}
                        placeholder="(11) 99999-9999"
                        aria-invalid={Boolean(errors.phone)}
                        className="mt-2 w-full border border-[#111111]/20 bg-[#FFFFFF] px-4 py-3 text-sm text-[#111111] placeholder:text-[#77736C]/70 focus:border-[#111111] focus:outline-none"
                      />
                      {errors.phone && (
                        <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-project-type"
                        className="block text-xs font-medium tracking-[0.14em] uppercase text-[#111111]"
                      >
                        Tipo de Projeto *
                      </label>
                      <select
                        id="contact-project-type"
                        name="projectType"
                        value={formData.projectType}
                        onChange={(e) => {
                          setFormData((prev) => ({ ...prev, projectType: e.target.value }));
                          if (errors.projectType)
                            setErrors((prev) => ({ ...prev, projectType: undefined }));
                        }}
                        aria-invalid={Boolean(errors.projectType)}
                        className="mt-2 w-full border border-[#111111]/20 bg-[#FFFFFF] px-4 py-3 text-sm text-[#111111] focus:border-[#111111] focus:outline-none"
                      >
                        {PROJECT_TYPE_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                      {errors.projectType && (
                        <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.projectType}</p>
                      )}
                    </div>
                  </div>

                  <div className="mt-6">
                    <label
                      htmlFor="contact-description"
                      className="block text-xs font-medium tracking-[0.14em] uppercase text-[#111111]"
                    >
                      Descrição da Ideia *
                    </label>
                    <textarea
                      id="contact-description"
                      name="description"
                      rows={4}
                      required
                      value={formData.description}
                      onChange={(e) => {
                        setFormData((prev) => ({ ...prev, description: e.target.value }));
                        if (errors.description)
                          setErrors((prev) => ({ ...prev, description: undefined }));
                      }}
                      placeholder="Conte sobre o terreno, metragem aproximada, cidade e expectativas para o projeto..."
                      aria-invalid={Boolean(errors.description)}
                      className="mt-2 w-full border border-[#111111]/20 bg-[#FFFFFF] px-4 py-3 text-sm text-[#111111] placeholder:text-[#77736C]/70 focus:border-[#111111] focus:outline-none"
                    />
                    {errors.description && (
                      <p className="mt-1.5 text-xs text-[#9E2A2B]">{errors.description}</p>
                    )}
                  </div>

                  <div className="mt-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                    <p className="text-xs text-[#77736C]">
                      Campos marcados com * são obrigatórios.
                    </p>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2.5 bg-[#111111] px-8 py-4 text-xs font-medium tracking-[0.18em] uppercase text-[#FFFFFF] transition-colors hover:bg-[#2B2926] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#B9A58B]"
                    >
                      <span>Enviar Solicitação</span>
                      <ArrowUpRight className="h-4 w-4 text-[#B9A58B]" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
