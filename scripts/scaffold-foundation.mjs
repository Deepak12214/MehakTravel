// One-off generator for the shared contracts (stubs + route files). Safe to delete after the build.
import fs from 'node:fs';
import path from 'node:path';
const w = (p, c) => { fs.mkdirSync(path.dirname(p), { recursive: true }); if (!fs.existsSync(p)) fs.writeFileSync(p, c); };
const J = 'src/components/sites/jetsave';

// ---- home section stubs (each owned by one agent; they overwrite the file, keep the export name)
const sections = {
  Hero: 'HomeHero', Intro: 'HomeIntro', Stats: 'HomeStats', Services: 'HomeServices',
  Certifications: 'HomeCertifications', Destinations: 'HomeDestinations', Testimonials: 'HomeTestimonials', Newsletter: 'HomeNewsletter',
};
for (const [f, name] of Object.entries(sections))
  w(`${J}/home/${f}.tsx`, `export function ${name}() {\n  return <section data-stub="${name}" className="min-h-40" />;\n}\n`);

// ---- page stubs
const pages = { AboutPage: 'AboutPage', ContactPage: 'ContactPage', VisaServicesPage: 'VisaServicesPage', InternationalToursPage: 'InternationalToursPage', PrivacyPage: 'PrivacyPage', TermsPage: 'TermsPage', RefundPage: 'RefundPage', BankDetailsPage: 'BankDetailsPage' };
for (const [f, name] of Object.entries(pages))
  w(`${J}/pages/${f}.tsx`, `export function ${name}() {\n  return <section data-stub="${name}" className="min-h-40" />;\n}\n`);

// ---- chrome stubs
w(`${J}/chrome/Header.tsx`, `export function Header() {\n  return <header data-stub="Header" />;\n}\n`);
w(`${J}/chrome/Footer.tsx`, `export function Footer() {\n  return <footer data-stub="Footer" />;\n}\n`);
w(`${J}/chrome/Preloader.tsx`, `'use client';\nexport function Preloader() {\n  return null;\n}\n`);
w(`${J}/chrome/BackToTop.tsx`, `'use client';\nexport function BackToTop() {\n  return null;\n}\n`);
w(`${J}/modals/VisaAutoModal.tsx`, `'use client';\nexport function VisaAutoModal() {\n  return null;\n}\n`);

// ---- routes
const routes = [
  ['', 'Home', 'HomePage'],
  ['about-us', 'About us', 'AboutPage'], ['contact-us', 'Contact us', 'ContactPage'],
  ['visa-services', 'Visa Services', 'VisaServicesPage'], ['international-tours', 'International Tours', 'InternationalToursPage'],
  ['privacy-policy', 'Privacy Policy', 'PrivacyPage'], ['terms-conditions', 'Terms & Conditions', 'TermsPage'],
  ['refund-policy', 'Refund and Cancellation policy', 'RefundPage'], ['bank-details', 'Bank Details', 'BankDetailsPage'],
];
for (const [slug, title, comp] of routes) {
  if (!slug) continue;
  const p = `src/app/${slug}/page.tsx`;
  fs.mkdirSync(path.dirname(p), { recursive: true });
  fs.writeFileSync(p, `import type { Metadata } from "next";\nimport { ${comp} } from "@/components/sites/jetsave/pages/${comp}";\n\nexport const metadata: Metadata = { title: ${JSON.stringify(title + ' - Jetsave')} };\n\nexport default function Page() {\n  return <${comp} />;\n}\n`);
}
