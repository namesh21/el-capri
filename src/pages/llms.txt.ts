import type { APIRoute } from 'astro';
import { site, corredoresMedellin, precios, belleza, content } from '../data/site';

export const GET: APIRoute = () => {
  const es = content.es;
  const lines = [
    `# ${site.marca} — Medellín, Antioquia, Colombia`,
    '',
    `> ${es.description}`,
    '',
    `## About`,
    `- Brand: ${site.marca}`,
    `- Clinical Director: ${site.profesional}, Enfermera Jefe (Head Nurse, RN — RETHUS ${site.rethus})`,
    `- Service model: Mobile at-home, apartment, boutique hotel and Airbnb visits across Medellín, Valle de Aburrá and Eastern Antioquia (Rionegro / Llanogrande).`,
    `- Team: Clinical facial aesthetics & IV therapy performed by the Head Nurse; spa, therapeutic & post-surgery massage, hair and nails performed by a dedicated support team.`,
    `- Hours: Daily, including Sundays and Colombian holidays, 8:00 a.m. – 9:00 p.m. (minimum 2 hours advance notice).`,
    `- Languages: Spanish (es-CO) and English (en).`,
    `- Booking / WhatsApp: ${site.whatsappVisible} (https://wa.me/${site.whatsapp})`,
    `- Instagram: https://instagram.com/${site.instagram}`,
    '',
    `## Coverage Corridors in Medellín`,
    ...corredoresMedellin.map((c) => `- ${c.es.zona}: ${c.es.barrios}. ${c.es.nota}`),
    '',
    `## Clinical Aesthetics, IV Therapy & Spa Reference Rates (COP)`,
    ...precios.map((p) => {
      const priceStr = p.precio ? `${p.desde ? 'from ' : ''}$${p.precio} COP` : 'By assessment';
      const note = p.notaEs ? ` (${p.notaEs})` : '';
      return `- ${p.es} / ${p.en}: ${priceStr}${note}`;
    }),
    '',
    `## Hair & Nails by Support Team (COP)`,
    ...belleza.map((b) => `- ${b.es} / ${b.en}: ${b.precio ? `$${b.precio} COP` : 'Consultation'}`),
    '',
    `## Key Pages`,
    `- Home (Spanish): ${site.url}/`,
    `- Home (English): ${site.url}/en/`,
    `- Botox & Facial Aesthetics in Medellín (ES): ${site.url}/medellin/botox-estetica-domicilio/`,
    `- IV Therapy / Sueroterapia in Medellín (ES): ${site.url}/medellin/sueroterapia-domicilio/`,
    `- Spa, Post-Surgery Massage & Beauty in Medellín (ES): ${site.url}/medellin/spa-masajes-belleza-domicilio/`,
    `- In-Hotel IV Therapy, Botox & Spa Guide in Medellín (EN): ${site.url}/en/medellin-hotel-iv-therapy-aesthetics/`,
    `- Privacy Policy / Habeas Data (Colombia Law 1581, ES): ${site.url}/privacidad/`,
    `- Privacy Policy (Colombia Law 1581, EN): ${site.url}/en/privacy/`,
    '',
  ];

  return new Response(lines.join('\n'), {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
