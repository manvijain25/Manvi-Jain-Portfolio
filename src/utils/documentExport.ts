import { jsPDF } from 'jspdf';
import { PORTFOLIO_DATA } from '../data/portfolioData';

/**
 * Editorial Magazine Resume Palette
 * Intentionally distinct from the dark Obsidian web portfolio:
 * Warm Alabaster Paper · Deep Forest-Slate Ink · Terracotta Accent · Soft Linen Rail
 */
const THEME = {
  paper: [250, 247, 242] as const,
  linen: [241, 235, 225] as const,
  forest: [24, 34, 30] as const,
  terracotta: [184, 74, 57] as const,
  sage: [94, 102, 96] as const,
  body: [44, 48, 46] as const,
  rule: [216, 206, 192] as const,
};

function drawSideHeading(doc: jsPDF, text: string, x: number, y: number, w: number): number {
  doc.setFont('courier', 'bold');
  doc.setFontSize(7.4);
  doc.setTextColor(...THEME.terracotta);
  doc.text(text.toUpperCase(), x, y);
  doc.setDrawColor(...THEME.rule);
  doc.setLineWidth(0.3);
  doc.line(x, y + 1.8, x + w, y + 1.8);
  return y + 6.2;
}

function drawMainHeading(doc: jsPDF, index: string, text: string, x: number, y: number, w: number): number {
  doc.setFont('courier', 'bold');
  doc.setFontSize(7.2);
  doc.setTextColor(...THEME.terracotta);
  doc.text(index, x, y);

  doc.setFont('times', 'bold');
  doc.setFontSize(12);
  doc.setTextColor(...THEME.forest);
  doc.text(text.toUpperCase(), x + 7.5, y);

  doc.setDrawColor(...THEME.forest);
  doc.setLineWidth(0.45);
  doc.line(x, y + 2.3, x + w, y + 2.3);
  return y + 7.8;
}

/**
 * Generates and downloads a bespoke, single-page editorial magazine Resume PDF.
 * Features distinct warm alabaster/forest/terracotta theme, Times + Helvetica + Courier
 * font pairing, asymmetrical two-column layout, and real clickable links.
 */
export function downloadResumePdf(): void {
  const doc = new jsPDF({ unit: 'mm', format: 'a4' });
  const pageW = doc.internal.pageSize.getWidth(); // 210
  const pageH = doc.internal.pageSize.getHeight(); // 297
  const sidebarW = 68;
  const sidePad = 11;
  const sideInnerW = sidebarW - sidePad * 2;
  const mainX = sidebarW + 11;
  const mainW = pageW - mainX - 12;

  const {
    personal,
    contact,
    education,
    projects,
    experiences,
    skillGroups,
    hobbies,
    interests,
    strengths,
  } = PORTFOLIO_DATA;

  // Full-bleed paper & linen sidebar surfaces
  doc.setFillColor(...THEME.paper);
  doc.rect(0, 0, pageW, pageH, 'F');
  doc.setFillColor(...THEME.linen);
  doc.rect(0, 0, sidebarW, pageH, 'F');

  // Top terracotta editorial crown rule spanning across both columns
  doc.setFillColor(...THEME.terracotta);
  doc.rect(0, 0, pageW, 2.2, 'F');

  // Subtle vertical hairline divider between sidebar & main canvas
  doc.setDrawColor(...THEME.rule);
  doc.setLineWidth(0.35);
  doc.line(sidebarW, 2.2, sidebarW, pageH);

  // =========================================================
  // LEFT LINEN SIDEBAR — Monogram, Contact, Education, Skills
  // =========================================================
  let sy = 16;

  // Double-framed editorial serif monogram crest
  doc.setDrawColor(...THEME.forest);
  doc.setLineWidth(0.6);
  doc.rect(sidePad, sy, 20, 20);
  doc.setDrawColor(...THEME.terracotta);
  doc.setLineWidth(0.25);
  doc.rect(sidePad + 1.4, sy + 1.4, 17.2, 17.2);
  doc.setFont('times', 'italic');
  doc.setFontSize(17);
  doc.setTextColor(...THEME.forest);
  doc.text('MJ', sidePad + 10, sy + 12.8, { align: 'center' });

  doc.setFont('courier', 'normal');
  doc.setFontSize(6.6);
  doc.setTextColor(...THEME.sage);
  doc.text('RESUME', sidePad + 24, sy + 8.5);
  doc.text('EDITION 2026', sidePad + 24, sy + 12.5);
  doc.setTextColor(...THEME.terracotta);
  doc.text(personal.location, sidePad + 24, sy + 16.5);

  sy += 31;

  // Contact block (with real clickable links!)
  sy = drawSideHeading(doc, 'Contact', sidePad, sy, sideInnerW);

  const contactItems: { label: string; value: string; url?: string }[] = [
    { label: 'EMAIL', value: contact.email, url: `mailto:${contact.email}` },
    { label: 'PHONE', value: contact.phone, url: contact.phoneHref ?? undefined },
    { label: 'GITHUB', value: contact.github, url: contact.githubHref ?? undefined },
    { label: 'LINKEDIN', value: contact.linkedin, url: contact.linkedinHref ?? undefined },
  ];

  for (const item of contactItems) {
    doc.setFont('courier', 'normal');
    doc.setFontSize(6.1);
    doc.setTextColor(...THEME.sage);
    doc.text(item.label, sidePad, sy);
    sy += 3.3;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(...THEME.forest);
    const wrapped = doc.splitTextToSize(item.value, sideInnerW);
    if (item.url) {
      doc.textWithLink(wrapped[0], sidePad, sy, { url: item.url });
      if (wrapped.length > 1) {
        doc.text(wrapped.slice(1), sidePad, sy + 3.4);
      }
    } else {
      doc.text(wrapped, sidePad, sy);
    }
    sy += wrapped.length * 3.4 + 2.8;
  }

  sy += 2;

  // Education block
  sy = drawSideHeading(doc, 'Education', sidePad, sy, sideInnerW);
  doc.setFont('times', 'bold');
  doc.setFontSize(9.2);
  doc.setTextColor(...THEME.forest);
  const instLines = doc.splitTextToSize(education.institution, sideInnerW);
  doc.text(instLines, sidePad, sy);
  sy += instLines.length * 3.9 + 1;

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.8);
  doc.setTextColor(...THEME.body);
  const degLines = doc.splitTextToSize(education.degree, sideInnerW);
  doc.text(degLines, sidePad, sy);
  sy += degLines.length * 3.6 + 1.2;

  doc.setFont('courier', 'bold');
  doc.setFontSize(7.4);
  doc.setTextColor(...THEME.terracotta);
  doc.text(education.duration, sidePad, sy);
  sy += 9;

  // Skills & Tools block
  sy = drawSideHeading(doc, 'Skills & Tools', sidePad, sy, sideInnerW);
  for (const group of skillGroups) {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.4);
    doc.setTextColor(...THEME.forest);
    doc.text(group.label, sidePad, sy);
    sy += 3.5;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.4);
    doc.setTextColor(...THEME.body);
    const itemsText = group.items
      .map((i) => (i.qualifier ? `${i.name} (${i.qualifier})` : i.name))
      .join('  ·  ');
    const wrapped = doc.splitTextToSize(itemsText, sideInnerW);
    doc.text(wrapped, sidePad, sy);
    sy += wrapped.length * 3.5 + 3.4;
  }

  sy += 1.5;

  // Personal Strengths
  sy = drawSideHeading(doc, 'Strengths', sidePad, sy, sideInnerW);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(...THEME.body);
  const strLines = doc.splitTextToSize(strengths.join('  ·  '), sideInnerW);
  doc.text(strLines, sidePad, sy);
  sy += strLines.length * 3.6 + 5.5;

  // Interests
  sy = drawSideHeading(doc, 'Interests', sidePad, sy, sideInnerW);
  doc.setFont('times', 'italic');
  doc.setFontSize(8.6);
  doc.setTextColor(...THEME.forest);
  const intLines = doc.splitTextToSize(interests.join('  /  '), sideInnerW);
  doc.text(intLines, sidePad, sy);

  // =========================================================
  // RIGHT ALABASTER COLUMN — Header, Profile, Projects, Experience
  // =========================================================
  let my = 24;

  // Monumental Editorial Serif Nameplate
  doc.setFont('times', 'bold');
  doc.setFontSize(31);
  doc.setTextColor(...THEME.forest);
  doc.text('Manvi Jain', mainX, my);
  my += 6.8;

  doc.setFont('times', 'italic');
  doc.setFontSize(11);
  doc.setTextColor(...THEME.terracotta);
  doc.text('AI Enthusiast  ·  Research  ·  Marketing  ·  Branding', mainX, my);
  my += 5.5;

  // Refined double rule accent under masthead
  doc.setDrawColor(...THEME.terracotta);
  doc.setLineWidth(0.7);
  doc.line(mainX, my, mainX + 26, my);
  doc.setDrawColor(...THEME.rule);
  doc.setLineWidth(0.3);
  doc.line(mainX + 28, my, mainX + mainW, my);
  my += 8.5;

  // 01. PROFILE
  my = drawMainHeading(doc, '01', 'Profile', mainX, my, mainW);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.4);
  doc.setTextColor(...THEME.body);
  const bioLines = doc.splitTextToSize(personal.heroBio[0], mainW);
  doc.text(bioLines, mainX, my);
  my += bioLines.length * 4.05 + 2.2;

  doc.setFont('times', 'italic');
  doc.setFontSize(9.1);
  doc.setTextColor(...THEME.forest);
  const quoteLines = doc.splitTextToSize(`“${personal.headline}”`, mainW);
  doc.text(quoteLines, mainX, my);
  my += quoteLines.length * 4.2 + 5.8;

  // 02. PROJECTS (Ordexa -> Jain Real Estate -> Clivio)
  my = drawMainHeading(doc, '02', 'Selected Projects', mainX, my, mainW);

  for (const project of projects) {
    // Title row with status aligned right
    doc.setFont('times', 'bold');
    doc.setFontSize(11.2);
    doc.setTextColor(...THEME.forest);
    doc.text(project.title, mainX, my);

    doc.setFont('courier', 'normal');
    doc.setFontSize(6.6);
    doc.setTextColor(...THEME.terracotta);
    doc.text(project.status.toUpperCase(), mainX + mainW, my, { align: 'right' });
    my += 4.2;

    doc.setFont('times', 'italic');
    doc.setFontSize(8.7);
    doc.setTextColor(...THEME.sage);
    doc.text(project.tagline, mainX, my);
    my += 4.2;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.1);
    doc.setTextColor(...THEME.body);
    const descLines = doc.splitTextToSize(project.description, mainW);
    doc.text(descLines, mainX, my);
    my += descLines.length * 3.7 + 1;

    const probLines = doc.splitTextToSize(`Focus: ${project.problem}`, mainW);
    doc.setFontSize(7.7);
    doc.setTextColor(...THEME.sage);
    doc.text(probLines, mainX, my);
    my += probLines.length * 3.5 + 1.2;

    // Confirmed technologies + clickable live URL
    let metaX = mainX;
    if (project.technologies && project.technologies.length > 0) {
      doc.setFont('courier', 'bold');
      doc.setFontSize(6.9);
      doc.setTextColor(...THEME.forest);
      const techText = project.technologies.join(' / ');
      doc.text(techText, metaX, my);
      metaX += doc.getTextWidth(techText) + 5;
    }

    if (project.liveUrl) {
      doc.setFont('courier', 'normal');
      doc.setFontSize(6.9);
      doc.setTextColor(...THEME.terracotta);
      const shortUrl = project.liveUrl.replace(/^https?:\/\//, '').replace(/\/$/, '');
      doc.textWithLink(`Live: ${shortUrl}`, metaX, my, { url: project.liveUrl });
    }

    my += 6.2;
  }

  my += 1.5;

  // 03. EXPERIENCE (clean vertical editorial line)
  my = drawMainHeading(doc, '03', 'Experience', mainX, my, mainW);
  const expStartY = my - 1;

  experiences.forEach((exp, idx) => {
    // Timeline dot on left rail
    doc.setFillColor(...THEME.terracotta);
    doc.circle(mainX + 1.6, my - 1.1, 1.05, 'F');

    doc.setFont('times', 'bold');
    doc.setFontSize(10.8);
    doc.setTextColor(...THEME.forest);
    doc.text(exp.organization, mainX + 6, my);

    doc.setFont('times', 'italic');
    doc.setFontSize(9.2);
    doc.setTextColor(...THEME.terracotta);
    doc.text(exp.role, mainX + mainW, my, { align: 'right' });
    my += 4.3;

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.9);
    doc.setTextColor(...THEME.body);
    const bulletText = exp.details.join('  ·  ');
    const bLines = doc.splitTextToSize(bulletText, mainW - 6);
    doc.text(bLines, mainX + 6, my);
    my += bLines.length * 3.8 + (idx < experiences.length - 1 ? 5.2 : 3);
  });

  // Connecting fine vertical rule along experience nodes
  doc.setDrawColor(...THEME.rule);
  doc.setLineWidth(0.3);
  doc.line(mainX + 1.6, expStartY, mainX + 1.6, my - 6.5);

  my += 4;

  // 04. BEYOND THE SCREEN (Hobbies footer row)
  my = drawMainHeading(doc, '04', 'Beyond the Screen', mainX, my, mainW);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.1);
  doc.setTextColor(...THEME.body);
  const hobLines = doc.splitTextToSize(hobbies.join('   ·   '), mainW);
  doc.text(hobLines, mainX, my);

  // Subtle quiet footer on main canvas
  doc.setDrawColor(...THEME.rule);
  doc.setLineWidth(0.25);
  doc.line(mainX, pageH - 13, mainX + mainW, pageH - 13);
  doc.setFont('courier', 'normal');
  doc.setFontSize(6.5);
  doc.setTextColor(...THEME.sage);
  doc.text('MANVI JAIN — RESUME', mainX, pageH - 8.5);
  doc.text(contact.email, mainX + mainW, pageH - 8.5, { align: 'right' });

  doc.save('Manvi-Jain-Resume.pdf');
}
