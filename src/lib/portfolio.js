const published = (items = []) => items.filter(item => item.published !== false).sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));
const clean = value => String(value || '').replace(/[\u2013\u2014]/g, '-').replace(/[\u2018\u2019]/g, "'").replace(/\u00b7/g, '|');
const assetUrl = path => new URL(`${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`, window.location.origin).href;

async function loadImage(path) {
  if (!path) return null;
  try {
    const image = new Image();
    image.crossOrigin = 'anonymous';
    image.src = assetUrl(path);
    await image.decode();
    const canvas = document.createElement('canvas');
    const scale = Math.min(1, 1600 / Math.max(image.naturalWidth, image.naturalHeight));
    canvas.width = Math.round(image.naturalWidth * scale); canvas.height = Math.round(image.naturalHeight * scale);
    canvas.getContext('2d').drawImage(image, 0, 0, canvas.width, canvas.height);
    return { data: canvas.toDataURL('image/jpeg', .85), width: canvas.width, height: canvas.height };
  } catch { return null; }
}

export async function downloadPortfolio(site, data) {
  const { jsPDF } = await import('jspdf');
  const pdf = new jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4', compress: true });
  const W = 297, H = 210, green = [5, 89, 67], ink = [24, 42, 38], muted = [91, 108, 101];
  const projects = published(data.projects), certs = published(data.certifications);
  const activities = published(data.activities), journey = published(data.journey);
  const evidence = [...journey.filter(x => x.image).map(x => ({ title: x.title, subtitle: x.place, image: x.image })), ...activities.filter(x => x.image).map(x => ({ title: x.title, subtitle: x.type, image: x.image })), ...certs.map(x => ({ title: x.title, subtitle: [x.issuer, x.issued].filter(Boolean).join(' | '), image: x.image }))];
  const images = await Promise.all(evidence.map(x => loadImage(x.image)));
  const txt = (value, x, y, size = 11, color = ink, bold = false, width) => {
    pdf.setFont('helvetica', bold ? 'bold' : 'normal'); pdf.setFontSize(size); pdf.setTextColor(...color);
    const lines = width ? pdf.splitTextToSize(clean(value), width) : [clean(value)];
    pdf.text(lines, x, y); return lines.length * size * .42;
  };
  const page = (section, number) => {
    if (number > 1) pdf.addPage();
    pdf.setFillColor(248, 250, 247); pdf.rect(0, 0, W, H, 'F');
    pdf.setFillColor(...green); pdf.rect(0, 0, 4, H, 'F');
    txt("ABDUL WAFA'  /  PORTOFOLIO", 16, 13, 8, green, true);
    pdf.setFont('helvetica', 'bold'); pdf.setFontSize(8); pdf.setTextColor(...muted); pdf.text(section.toUpperCase(), 281, 13, { align: 'right' });
    pdf.setDrawColor(215, 226, 219); pdf.line(16, 18, 281, 18);
    pdf.line(16, 197, 281, 197); txt('PORTOFOLIO  /  FRONT-END & SYSTEM', 16, 203, 7, muted);
    txt(String(number).padStart(2, '0'), 275, 203, 8, green, true);
  };
  const link = (label, url, x, y, width = 65) => {
    if (!url) return;
    pdf.setFillColor(...green); pdf.roundedRect(x, y, width, 11, 2, 2, 'F');
    txt(`${label}  >`, x + 4, y + 7.2, 9, [255, 255, 255], true);
    pdf.link(x, y, width, 11, { url });
  };
  const contain = (image, x, y, w, h) => {
    if (!image) return false;
    const scale = Math.min(w / image.width, h / image.height);
    const iw = image.width * scale, ih = image.height * scale;
    pdf.addImage(image.data, 'JPEG', x + (w-iw)/2, y + (h-ih)/2, iw, ih); return true;
  };
  let n = 1;
  page('Profil', n++);
  pdf.setFillColor(...green); pdf.roundedRect(180, 30, 100, 150, 3, 3, 'F');
  txt('PORTOFOLIO', 18, 49, 12, green, true);
  txt(site.identity.name, 18, 70, 29, ink, true, 150);
  txt(data.hero.eyebrow, 18, 81, 12, green, true, 150);
  txt(data.hero.lead, 18, 99, 13, ink, false, 143);
  txt(data.hero.description, 18, 122, 10, muted, false, 143);
  txt('DARI KEBUTUHAN', 191, 62, 10, [184, 219, 200], true);
  txt('MENJADI', 191, 78, 19, [255, 255, 255], true);
  txt('ANTARMUKA.', 191, 90, 19, [255, 255, 255], true);
  txt('Project / Proses / Bukti', 191, 114, 11, [218, 235, 222]);
  link('GitHub', site.links.github, 18, 169, 42);
  link('Email', `mailto:${site.contact.email}`, 64, 169, 40);
  projects.forEach((project, index) => {
    page('Project', n++);
    txt(`PROJECT ${String(index + 1).padStart(2, '0')}  /  ${project.period || ''}`, 18, 33, 9, green, true);
    txt(project.title, 18, 47, 23, ink, true, 245);
    txt([project.type, project.role].filter(Boolean).join(' | '), 18, 58, 10, muted, true, 255);
    pdf.setFillColor(231, 240, 232); pdf.roundedRect(18, 69, 113, 91, 3, 3, 'F');
    txt('KONTEKS', 25, 81, 9, green, true);
    txt(project.summary, 25, 90, 11, ink, false, 99);
    txt('HASIL', 25, 120, 9, green, true);
    txt(project.result, 25, 129, 10, ink, false, 99);
    txt('KONTRIBUSI', 143, 78, 9, green, true);
    let y = 88;
    (project.contributions || []).slice(0, 4).forEach(item => { const height = txt(`- ${item}`, 143, y, 10, ink, false, 130); y += height + 4; });
    txt('TEKNOLOGI', 143, 151, 9, green, true);
    txt((project.stack || []).join('  /  '), 143, 160, 9, muted, false, 130);
    if (project.link) link('Buka project', project.link, 18, 175, 58);
  });
  for (let i = 0; i < evidence.length; i += 2) {
    page('Bukti & sertifikasi', n++);
    txt('Pembelajaran yang terdokumentasi', 18, 34, 19, ink, true);
    txt('Klik gambar untuk membuka dokumen asli.', 18, 42, 9, muted);
    evidence.slice(i, i + 2).forEach((item, col) => {
      const x = 18 + col * 134;
      pdf.setFillColor(255, 255, 255); pdf.roundedRect(x, 50, 128, 136, 3, 3, 'F');
      if (contain(images[i + col], x + 5, 55, 118, 92)) pdf.link(x + 5, 55, 118, 92, { url: assetUrl(item.image) });
      else txt('Gambar tidak tersedia', x + 8, 100, 10, muted);
      txt(item.title, x + 7, 157, 11, ink, true, 114);
      txt(item.subtitle, x + 7, 177, 8, muted, false, 114);
    });
  }
  page('Dokumentasi & kontak', n++);
  txt('Jelajahi bukti lainnya', 18, 38, 22, ink, true);
  txt('Paper, dokumen kegiatan, dan kontak dapat dibuka langsung dari PDF.', 18, 49, 10, muted);
  let y = 68;
  activities.filter(x => x.link || x.document).forEach(item => {
    txt(item.title, 18, y, 12, ink, true, 175);
    txt([item.type, item.period].filter(Boolean).join(' | '), 18, y + 8, 9, muted, false, 175);
    link(item.document ? 'Lihat sertifikat' : 'Baca paper', item.document ? assetUrl(item.document) : item.link, 213, y - 5, 63);
    y += 24;
  });
  txt('MARI BERDISKUSI', 18, 151, 9, green, true);
  txt(site.contact.email, 18, 162, 14, ink, true);
  txt(site.contact.location, 18, 171, 9, muted);
  link('Kirim email', `mailto:${site.contact.email}`, 213, 153, 63);
  pdf.save('Abdul-Wafa-Portofolio.pdf');
}
