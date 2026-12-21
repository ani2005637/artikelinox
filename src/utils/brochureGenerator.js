import { BRAND, PRODUCT_CATEGORIES, SERVICES, CONTACT_INFO } from '../data/siteData';

function escapePdfText(str) {
  return String(str)
    .replace(/[^\x20-\x7E]/g, ' ')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

/**
 * Generates a real, standards-compliant PDF brochure client-side with zero extra dependencies.
 */
function buildBrochurePdfBlob() {
  const lines = [];
  let y = 780;

  const pushText = (text, size = 10, x = 50, font = 'F1') => {
    lines.push(`BT /${font} ${size} Tf ${x} ${y} Td (${escapePdfText(text)}) Tj ET`);
  };

  const pushRect = (x, rectY, w, h, r, g, b) => {
    lines.push(`${r} ${g} ${b} rg ${x} ${rectY} ${w} ${h} re f`);
  };

  // Dark petrol header band
  pushRect(0, 720, 612, 122, 0.043, 0.09, 0.102);
  // Official Artikel teal accent bar
  pushRect(50, 742, 64, 4, 0.184, 0.631, 0.651);

  // Header typography
  lines.push('0.95 0.96 0.97 rg');
  y = 785;
  pushText(BRAND.name, 26, 50, 'F2');
  lines.push('0.184 0.631 0.651 rg');
  y = 762;
  pushText(BRAND.tagline.toUpperCase(), 9.5, 50, 'F1');
  lines.push('0.68 0.72 0.74 rg');
  y = 728;
  pushText(`${BRAND.group}  |  makes everything better`, 8.5, 50, 'F1');

  // Body dark petrol text
  lines.push('0.09 0.16 0.18 rg');
  y = 690;
  pushText('PRODUCT CATALOGUE — 11 COMMERCIAL KITCHEN LINES', 11, 50, 'F2');
  pushRect(50, 682, 512, 1, 0.118, 0.494, 0.514);

  y = 660;
  PRODUCT_CATEGORIES.forEach((cat, idx) => {
    lines.push('0.10 0.12 0.15 rg');
    pushText(
      `${String(idx + 1).padStart(2, '0')}. ${cat.name}  [${cat.steelGrade}]`,
      10,
      50,
      'F2'
    );
    y -= 13;
    lines.push('0.35 0.38 0.42 rg');
    const summary = cat.subProducts.slice(0, 5).map((p) => p.name).join(' · ');
    pushText(summary.slice(0, 92), 8.5, 68, 'F1');
    y -= 17;
  });

  // Services block
  y -= 8;
  lines.push('0.09 0.16 0.18 rg');
  pushText('END-TO-END SERVICES', 11, 50, 'F2');
  pushRect(50, y - 7, 512, 1, 0.118, 0.494, 0.514);
  y -= 24;
  lines.push('0.28 0.33 0.35 rg');
  pushText(
    SERVICES.map((s, i) => `${i + 1}. ${s.title}`).join('   ->   '),
    9.5,
    50,
    'F1'
  );

  // Footer band
  pushRect(0, 0, 612, 74, 0.043, 0.09, 0.102);
  pushRect(0, 74, 612, 2.5, 0.184, 0.631, 0.651);
  lines.push('0.90 0.92 0.95 rg');
  y = 46;
  pushText(`${CONTACT_INFO.headOffice}`, 8.5, 50, 'F1');
  lines.push('0.70 0.74 0.79 rg');
  y = 30;
  pushText(`Email: ${CONTACT_INFO.email}   |   Phone: ${CONTACT_INFO.phone}   |   Web: ${CONTACT_INFO.website}`, 8.5, 50, 'F1');
  y = 14;
  pushText('Placeholder Digital Catalogue — Replace with official print brochure PDF in /public.', 7.5, 50, 'F1');

  const contentStream = lines.join('\n');
  const encoder = new TextEncoder();

  const objects = [
    '1 0 obj << /Type /Catalog /Pages 2 0 R >> endobj',
    '2 0 obj << /Type /Pages /Kids [3 0 R] /Count 1 >> endobj',
    '3 0 obj << /Type /Page /Parent 2 0 R /MediaBox [0 0 612 842] /Resources << /Font << /F1 4 0 R /F2 5 0 R >> >> /Contents 6 0 R >> endobj',
    '4 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica >> endobj',
    '5 0 obj << /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >> endobj',
    `6 0 obj << /Length ${encoder.encode(contentStream).length} >> stream\n${contentStream}\nendstream endobj`,
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  for (const obj of objects) {
    offsets.push(encoder.encode(pdf).length);
    pdf += obj + '\n';
  }

  const xrefOffset = encoder.encode(pdf).length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i <= objects.length; i++) {
    pdf += String(offsets[i]).padStart(10, '0') + ' 00000 n \n';
  }
  pdf += `trailer << /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new Blob([pdf], { type: 'application/pdf' });
}

export function downloadBrochure() {
  const blob = buildBrochurePdfBlob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Artikel-Inox-Product-Brochure.pdf';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
