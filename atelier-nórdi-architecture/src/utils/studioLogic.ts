import type { PlanId, ProjectCategory, ProjectItem } from '../data/atelierData';

export interface InquiryFormData {
  name: string;
  email: string;
  phone: string;
  projectType: string;
  description: string;
}

export type InquiryFormErrors = Partial<Record<keyof InquiryFormData, string>>;

export function filterProjects(
  projects: readonly ProjectItem[],
  category: ProjectCategory
): ProjectItem[] {
  if (category === 'all') {
    return [...projects];
  }
  return projects.filter((project) => project.category === category);
}

export function mapPlanToProjectType(planId: PlanId): string {
  switch (planId) {
    case 'essential':
      return 'Projeto Essencial';
    case 'complete':
      return 'Arquitetura Completa';
    case 'full':
      return 'Experiência Completa';
  }
}

export function validateInquiryForm(data: InquiryFormData): InquiryFormErrors {
  const errors: InquiryFormErrors = {};
  const trimmedName = data.name.trim();
  const trimmedEmail = data.email.trim();
  const trimmedPhone = data.phone.trim();
  const trimmedType = data.projectType.trim();
  const trimmedDescription = data.description.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Informe seu nome completo (mínimo de 2 caracteres).';
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(trimmedEmail)) {
    errors.email = 'Informe um endereço de e-mail válido.';
  }

  if (trimmedPhone.length > 0) {
    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 8) {
      errors.phone = 'Informe um telefone válido com DDD ou deixe em branco.';
    }
  }

  if (!trimmedType) {
    errors.projectType = 'Selecione o tipo de projeto desejado.';
  }

  if (trimmedDescription.length < 15) {
    errors.description = 'Descreva brevemente sua ideia ou terreno (mínimo de 15 caracteres).';
  }

  return errors;
}

export function hasFormErrors(errors: InquiryFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function toggleFaqItem(openId: string | null, clickedId: string): string | null {
  return openId === clickedId ? null : clickedId;
}
