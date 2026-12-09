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
  const [images, projectImages, galleryImages, illustration, portrait, characterWork, characterPlan, characterProof] = await Promise.all([
    Promise.all(evidence.map(x => loadImage(x.image))),
    Promise.all(projects.map(x => loadImage(x.image))),
    Promise.all(projects.map(x => Promise.all((x.gallery || []).map(item => loadImage(item.image))))),
    loadImage('uploads/professional/portfolio-illustration.png'),
    loadImage(site.identity.resumePhoto),
    loadImage('uploads/professional/portfolio-character-work.png'),
    loadImage('uploads/professional/portfolio-character-plan.png'),
    loadImage('uploads/professional/portfolio-character-proof.png'),
  ]);
  const txt = (value, x, y, size = 11, color = ink, bold = false, width) => {
    pdf.setFont('helvetica', bold ? 'bold' : 'normal'); pdf.setFontSize(size); pdf.setTextColor(...color);
    const lines = width ? pdf.splitTextToSize(clean(value), width) : [clean(value)];
    pdf.text(lines, x, y); return lines.length * size * .42;
  };
  // Small vector accents stay outside the text and evidence areas.
  const sparkle = (x, y, size, color = [208, 166, 69]) => {
    pdf.setDrawColor(...color); pdf.setLineWidth(.6);
    pdf.line(x - size, y, x + size, y); pdf.line(x, y - size, x, y + size);
    pdf.setLineWidth(.2);
  };
  const dotGrid = (x, y, color = [175, 204, 180]) => {
    pdf.setFillColor(...color);
    for (let row = 0; row < 3; row++) for (let col = 0; col < 3; col++) pdf.circle(x + col * 2.2, y + row * 2.2, .45, 'F');
  };
  const clip = (x, y) => {
    pdf.setDrawColor(136, 181, 148); pdf.setLineWidth(.6);
    pdf.roundedRect(x, y, 4, 9, 2, 2, 'S');
    pdf.line(x + 1.4, y + 2, x + 1.4, y + 6.5); pdf.setLineWidth(.2);
  };
  const page = (section, number) => {
    if (number > 1) pdf.addPage();
    pdf.setFillColor(248, 250, 247); pdf.rect(0, 0, W, H, 'F');
    pdf.setFillColor(...green); pdf.rect(0, 0, 4, H, 'F');
    // The outer margin provides a consistent home for decorations on every slide.
    dotGrid(285, 27 + (number % 3) * 5);
    sparkle(288, 181 - (number % 3) * 4, 2.2);
    pdf.setDrawColor(206, 225, 209); pdf.setLineWidth(.45);
    pdf.circle(289, 105, 2.8, 'S'); pdf.setLineWidth(.2);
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
  // Concept diagrams explain the work; they are not screenshots of the products.
  const diagrams = {
    'project-lalotourism': ['Destinasi', 'Konten wisata', 'Kelola data'],
    'project-akusehat': ['Pendaftaran', 'Antrean', 'Status pasien'],
    'project-distribusi': ['Kebutuhan', 'Alur kerja', 'Antarmuka'],
    'project-ramu': ['Penilaian', 'Tinjau raport', 'Bagikan'],
  };
  const drawDiagram = (project, index, projectImage) => {
    const labels = diagrams[project.id] || ['Kebutuhan', 'Proses', 'Hasil'];
    const artwork = index % 2 === 0 ? characterPlan : characterWork;
    pdf.setFillColor(226, 239, 226); pdf.roundedRect(159, 66, 119, 105, 5, 5, 'F');
    pdf.setFillColor(244, 201, 92); pdf.circle(169, 76, 2, 'F');
    sparkle(270, 76, 2.6); dotGrid(165, 130);
    pdf.setFillColor(152, 198, 163); pdf.circle(269, 135, 3, 'F');
    if (projectImage) {
      contain(projectImage, 164, 72, 109, 68);
      if (project.link) pdf.link(164, 72, 109, 68, { url: project.link });
    } else if (artwork) contain(artwork, 176, 70, 85, 72);
    else {
      pdf.setFillColor(250, 252, 247); pdf.roundedRect(173, 80, 91, 54, 3, 3, 'F');
      pdf.setFillColor(...green); pdf.roundedRect(173, 80, 91, 9, 3, 3, 'F');
      pdf.setFillColor(183, 218, 188); pdf.roundedRect(182, 98, 55, 6, 2, 2, 'F');
      pdf.setFillColor(223, 235, 222); pdf.roundedRect(182, 110, 70, 6, 2, 2, 'F');
    }
    labels.forEach((label, i) => {
      const x = 166 + i * 36;
      pdf.setFillColor(255, 255, 255); pdf.roundedRect(x, 149, 33, 13, 3, 3, 'F');
      txt(label, x + 3, 157, 7, green, true, 28);
    });
    txt(projectImage ? (project.link ? 'DOKUMENTASI PROJECT / KLIK UNTUK MEMBUKA' : 'DOKUMENTASI PROJECT') : 'ILUSTRASI KONSEP', 160, 179, 7, muted, true);
  };
  let n = 1;
  page('Profil', n++);
  pdf.setFillColor(225, 239, 224); pdf.roundedRect(159, 27, 120, 149, 5, 5, 'F');
  if (illustration) contain(illustration, 164, 36, 110, 94);
  else if (portrait) contain(portrait, 185, 38, 68, 88);
  sparkle(169, 31, 2.5); sparkle(271, 168, 2);
  pdf.setFillColor(255, 255, 255); pdf.roundedRect(170, 133, 98, 29, 4, 4, 'F');
  clip(259, 130);
  txt('IDE  >  ALUR  >  ANTARMUKA', 177, 145, 9, green, true);
  txt('Project, proses, dan bukti karya', 177, 154, 8, muted);
  txt('PORTOFOLIO  /  FRONT-END', 18, 44, 10, green, true);
  txt(site.identity.name, 18, 64, 28, ink, true, 132);
  txt(data.hero.eyebrow, 18, 76, 11, green, true, 132);
  txt(data.hero.lead, 18, 93, 12, ink, false, 128);
  txt(data.hero.description, 18, 119, 9, muted, false, 128);
  link('GitHub', site.links.github, 18, 169, 42);
  link('Email', `mailto:${site.contact.email}`, 64, 169, 40);
  projects.forEach((project, index) => {
    page('Project', n++);
    txt(`PROJECT ${String(index + 1).padStart(2, '0')}  /  ${project.period || ''}`, 18, 33, 9, green, true);
    txt(project.title, 18, 46, 20, ink, true, 135);
    txt([project.type, project.role].filter(Boolean).join(' | '), 18, 61, 9, muted, true, 130);
    txt(project.summary, 18, 76, 11, ink, false, 128);
    txt('KONTRIBUSI', 18, 103, 9, green, true);
    let y = 112;
    (project.contributions || []).slice(0, 3).forEach(item => { const height = txt(`- ${item}`, 18, y, 9, ink, false, 128); y += height + 3; });
    txt('TEKNOLOGI', 18, 155, 8, green, true);
    txt((project.stack || []).join('  /  '), 18, 163, 8, muted, false, 128);
    drawDiagram(project, index, projectImages[index]);
    if (project.link) link('Buka project', project.link, 18, 175, 58);
    if (project.gallery?.length) {
      page('Dokumentasi project', n++);
      txt('Dokumentasi ' + project.title, 18, 36, 18, ink, true, 255);
      project.gallery.slice(0, 2).forEach((item, position) => {
        const x = 18 + position * 134;
        pdf.setFillColor(231, 240, 231); pdf.roundedRect(x, 48, 128, 137, 3, 3, 'F');
        pdf.setFillColor(255, 255, 255); pdf.roundedRect(x + 3, 51, 122, 95, 2, 2, 'F');
        if (!contain(galleryImages[index][position], x + 5, 53, 118, 91)) txt('Gambar tidak tersedia', x + 8, 100, 10, muted);
        txt(item.caption, x + 6, 158, 10, ink, false, 116);
      });
    }
  });
  for (let i = 0; i < evidence.length; i += 2) {
    page('Bukti & sertifikasi', n++);
    txt('Pembelajaran yang terdokumentasi', 18, 34, 19, ink, true);
    txt('Klik gambar untuk membuka dokumen asli.', 18, 42, 9, muted);
    evidence.slice(i, i + 2).forEach((item, col) => {
      const x = 18 + col * 134;
      pdf.setFillColor(231, 240, 231); pdf.roundedRect(x + 1.5, 51.5, 128, 136, 3, 3, 'F');
      pdf.setFillColor(255, 255, 255); pdf.roundedRect(x, 50, 128, 136, 3, 3, 'F');
      // A small clip and page marker frame the evidence without covering it.
      clip(x + 119, 46);
      pdf.setFillColor(239, 207, 113); pdf.roundedRect(x + 7, 51, 12, 2, 1, 1, 'F');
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
  sparkle(148, 143, 2.3); dotGrid(204, 177);
  if (characterProof) contain(characterProof, 155, 137, 48, 48);
  txt('MARI BERDISKUSI', 18, 151, 9, green, true);
  txt(site.contact.email, 18, 162, 14, ink, true);
  txt(site.contact.location, 18, 171, 9, muted);
  link('Kirim email', `mailto:${site.contact.email}`, 213, 153, 63);
  pdf.save('Abdul-Wafa-Portofolio.pdf');
}
