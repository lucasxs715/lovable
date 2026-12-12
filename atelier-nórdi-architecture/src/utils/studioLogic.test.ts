import test from 'node:test';
import assert from 'node:assert/strict';
import { PORTFOLIO_PROJECTS } from '../data/atelierData';
import {
  filterProjects,
  hasFormErrors,
  mapPlanToProjectType,
  toggleFaqItem,
  validateInquiryForm,
} from './studioLogic';

test('filterProjects returns all items for "all" and filters by category accurately', () => {
  const all = filterProjects(PORTFOLIO_PROJECTS, 'all');
  assert.equal(all.length, 4);

  const arch = filterProjects(PORTFOLIO_PROJECTS, 'architecture');
  assert.equal(arch.length, 1);
  assert.equal(arch[0].id, 'casa-horizonte');

  const fullBuild = filterProjects(PORTFOLIO_PROJECTS, 'full-build');
  assert.equal(fullBuild.length, 2);
});

test('mapPlanToProjectType maps every plan ID to expected form label', () => {
  assert.equal(mapPlanToProjectType('essential'), 'Projeto Essencial');
  assert.equal(mapPlanToProjectType('complete'), 'Arquitetura Completa');
  assert.equal(mapPlanToProjectType('full'), 'Experiência Completa');
});

test('validateInquiryForm rejects empty or invalid submissions and accepts valid payloads', () => {
  const invalidErrors = validateInquiryForm({
    name: 'A',
    email: 'not-an-email',
    phone: '123',
    projectType: '',
    description: 'Curta',
  });

  assert.equal(hasFormErrors(invalidErrors), true);
  assert.ok(invalidErrors.name);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.phone);
  assert.ok(invalidErrors.projectType);
  assert.ok(invalidErrors.description);

  const validErrors = validateInquiryForm({
    name: 'Marina Almeida',
    email: 'marina@exemplo.com',
    phone: '(11) 99999-1234',
    projectType: 'Arquitetura Completa',
    description: 'Terreno em aclive de 600m2 para residência contemporânea com pátio interno.',
  });

  assert.equal(hasFormErrors(validErrors), false);
});

test('toggleFaqItem opens closed item and collapses currently open item', () => {
  assert.equal(toggleFaqItem(null, 'faq-1'), 'faq-1');
  assert.equal(toggleFaqItem('faq-1', 'faq-1'), null);
  assert.equal(toggleFaqItem('faq-1', 'faq-2'), 'faq-2');
});
