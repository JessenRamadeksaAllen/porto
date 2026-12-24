import { mkdir, writeFile } from 'node:fs/promises';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  certifications,
  education,
  experience,
  profile,
  projects,
  skills,
  volunteering,
} from '../src/data.js';

const outputPath = resolve(dirname(fileURLToPath(import.meta.url)), '../public/cv.pdf');
const pages = [];
let currentPage;
let cursorY;

function plainText(value) {
  return String(value)
    .replace(/[–—]/g, '-')
    .replace(/[’‘]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/·/g, '|')
    .normalize('NFKD')
    .replace(/[^\x20-\x7e]/g, '');
}

function pdfEscape(value) {
  return plainText(value).replace(/[\\()]/g, '\\$&');
}

function drawText(text, x, y, font = 'F1', size = 9, color = '0.88 0.86 0.92') {
  currentPage.push(`BT /${font} ${size} Tf ${color} rg ${x} ${y} Td (${pdfEscape(text)}) Tj ET`);
}

function startPage(firstPage = false) {
  currentPage = [];
  pages.push(currentPage);
  currentPage.push('0.34 0.49 0.43 rg 48 806 499 3 re f');
  if (firstPage) {
    drawText(profile.name, 48, 777, 'F2', 23, '0.12 0.09 0.18');
    drawText(profile.role, 48, 758, 'F1', 10, '0.34 0.39 0.34');
    drawText(`${profile.email}  |  ${profile.linkedin}`, 48, 740, 'F1', 8.5, '0.34 0.39 0.34');
    cursorY = 713;
  } else {
    drawText(`${profile.name}  |  Resume`, 48, 785, 'F2', 10, '0.28 0.22 0.36');
    cursorY = 761;
  }
}

function ensureSpace(height) {
  if (cursorY - height < 48) {
    startPage();
  }
}

function wrap(text, maxLength = 100) {
  const words = plainText(text).split(/\s+/).filter(Boolean);
  const lines = [];
  let line = '';
  for (const word of words) {
    const candidate = line ? `${line} ${word}` : word;
    if (candidate.length > maxLength && line) {
      lines.push(line);
      line = word;
    } else {
      line = candidate;
    }
  }
  if (line) lines.push(line);
  return lines;
}

function section(title) {
  ensureSpace(28);
  cursorY -= 6;
  drawText(title.toUpperCase(), 48, cursorY, 'F2', 10, '0.34 0.49 0.43');
  cursorY -= 16;
}

function textLine(text, kind = 'body') {
  const isHeading = kind === 'heading';
  const x = kind === 'bullet' ? 59 : 48;
  const prefix = kind === 'bullet' ? '- ' : '';
  const lines = wrap(`${prefix}${text}`, 99);
  const lineHeight = isHeading ? 12 : 11;
  ensureSpace(lines.length * lineHeight + (isHeading ? 2 : 0));
  for (const [index, line] of lines.entries()) {
    drawText(line, x, cursorY, isHeading ? 'F2' : 'F1', isHeading ? 9 : 8.4, isHeading ? '0.16 0.12 0.22' : '0.32 0.29 0.36');
    cursorY -= lineHeight;
    if (index < lines.length - 1) ensureSpace(lineHeight);
  }
  if (isHeading) cursorY -= 2;
}

startPage(true);

section('Profile');
for (const line of wrap(profile.about, 100)) textLine(line);

section('Education');
textLine(`${education.institution} | ${education.degree}`, 'heading');
textLine(`${education.dates} | GPA ${education.gpa}`);
for (const highlight of education.highlights) textLine(highlight, 'bullet');

section('Experience');
for (const job of experience) {
  const location = job.location ? ` | ${job.location}` : '';
  textLine(`${job.role} | ${job.company} | ${job.dates}${location}`, 'heading');
  for (const detail of job.details) textLine(detail, 'bullet');
}

section('Projects');
for (const project of projects) {
  textLine(`${project.name} | ${project.dates}`, 'heading');
  textLine(project.description);
  if (project.technologies) textLine(`Technologies: ${project.technologies}`);
}

section('Volunteering');
for (const item of volunteering) {
  const organization = item.organization ? ` | ${item.organization}` : '';
  textLine(`${item.role}${organization} | ${item.dates}`, 'heading');
  textLine(item.details);
}

section('Skills & certifications');
for (const skillGroup of skills) {
  textLine(skillGroup.category, 'heading');
  textLine(skillGroup.items.join(', '));
}
textLine(`Certifications: ${certifications.join(', ')}`);

const fontRegularId = 3 + pages.length * 2;
const fontBoldId = fontRegularId + 1;
const objects = new Map();
objects.set(1, '<< /Type /Catalog /Pages 2 0 R >>');
const pageIds = pages.map((_, index) => 3 + index * 2);
objects.set(2, `<< /Type /Pages /Kids [${pageIds.map(id => `${id} 0 R`).join(' ')}] /Count ${pages.length} >>`);

pages.forEach((commands, index) => {
  const pageId = pageIds[index];
  const contentId = pageId + 1;
  const stream = `${commands.join('\n')}\n`;
  objects.set(pageId, `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /Font << /F1 ${fontRegularId} 0 R /F2 ${fontBoldId} 0 R >> >> /Contents ${contentId} 0 R >>`);
  objects.set(contentId, `<< /Length ${Buffer.byteLength(stream, 'ascii')} >>\nstream\n${stream}endstream`);
});
objects.set(fontRegularId, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>');
objects.set(fontBoldId, '<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>');

const objectCount = fontBoldId;
let pdf = '%PDF-1.4\n';
const offsets = Array(objectCount + 1).fill(0);
for (let id = 1; id <= objectCount; id++) {
  offsets[id] = Buffer.byteLength(pdf, 'ascii');
  pdf += `${id} 0 obj\n${objects.get(id)}\nendobj\n`;
}
const xrefOffset = Buffer.byteLength(pdf, 'ascii');
pdf += `xref\n0 ${objectCount + 1}\n0000000000 65535 f \n`;
for (let id = 1; id <= objectCount; id++) {
  pdf += `${String(offsets[id]).padStart(10, '0')} 00000 n \n`;
}
pdf += `trailer\n<< /Size ${objectCount + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF\n`;

await mkdir(dirname(outputPath), { recursive: true });
await writeFile(outputPath, pdf, 'ascii');
console.log(`Generated ${outputPath} (${pages.length} pages)`);
