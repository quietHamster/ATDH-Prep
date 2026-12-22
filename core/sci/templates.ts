// Every question template (generated questions with fresh numbers): chemistry calculations
// and Quantitative Reasoning. Template keys start with 'gen-' and are unique across sections.
import { CHEM_TEMPLATES } from './chem-gen';
import { QR_TEMPLATES_1 } from './qr-gen';
import { QR_TEMPLATES_2 } from './qr-gen2';
import type { Template } from './types';

export const QR_TEMPLATES: Template[] = [...QR_TEMPLATES_1, ...QR_TEMPLATES_2];
export const TEMPLATES: Template[] = [...CHEM_TEMPLATES, ...QR_TEMPLATES];
export const templateByKey = (key: string) => TEMPLATES.find((t) => t.key === key);
