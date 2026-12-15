const published = (items = []) => items.filter(item => item.published !== false).sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));

export async function downloadResume(site, data, { includeProfile = true } = {}) {
  const { jsPDF } = await import("jspdf");
  const pdf = new jsPDF({ unit: "mm", format: "a4" });
  const margin = 18, width = 174, bottom = 280;
  let y = 20;
  const clean = value => String(value || "").replace(/[\u2013\u2014]/g, "-").replace(/[\u2018\u2019]/g, "'").replace(/\u00b7/g, "|");
  const ensure = height => { if (y + height > bottom) { pdf.addPage(); y = 20; } };
  const line = (value, size = 9, bold = false, color = [35, 45, 48], maxWidth = width) => {
    if (!value) return;
    pdf.setFont("helvetica", bold ? "bold" : "normal"); pdf.setFontSize(size); pdf.setTextColor(...color);
    const lines = pdf.splitTextToSize(clean(value), maxWidth);
    const leading = size * .44;
    for (const text of lines) { ensure(leading); pdf.text(text, margin, y); y += leading; }
  };
  const section = title => {
    ensure(26); y += 2;
    line(title.toUpperCase(), 11, true, [4, 105, 72]);
    pdf.setDrawColor(190, 205, 198); pdf.setLineWidth(.2);
    pdf.line(margin, y - 1.5, margin + width, y - 1.5); y += 2;
  };
  const entry = (title, meta, description, details = []) => {
    ensure(16); line(title, 10, true); line(meta, 9, false, [90, 105, 110]);
    if (description) { y += 1; line(description); }
    details.forEach(detail => line(`- ${detail}`)); y += 2;
  };

  let hasPhoto = false;
  if (site.identity.resumePhoto) {
    try {
      const image = new Image();
      image.src = `${import.meta.env.BASE_URL}${site.identity.resumePhoto.replace(/^\//, "")}`;
      await image.decode();
      const canvas = document.createElement("canvas");
      canvas.width = canvas.height = 400;
      const ctx = canvas.getContext("2d");
      ctx.beginPath(); ctx.arc(200, 200, 200, 0, Math.PI * 2); ctx.clip();
      const size = Math.min(image.naturalWidth, image.naturalHeight);
      ctx.drawImage(image, (image.naturalWidth - size) / 2, 0, size, size, 0, 0, 400, 400);
      pdf.addImage(canvas.toDataURL("image/png"), "PNG", 160, 16, 32, 32);
      hasPhoto = true;
    } catch (error) { console.warn("Foto CV tidak dapat dimuat", error); }
  }
  const headerWidth = hasPhoto ? 132 : width;
  line(site.identity.name, 20, true, undefined, headerWidth); y += 1;
  if (includeProfile) line(data.hero.eyebrow, 11, true, [4, 105, 72], headerWidth);
  line([site.contact.location, site.contact.email, site.contact.phone].filter(Boolean).join(" | "), 8, false, undefined, headerWidth);
  for (const [label, url] of [["GitHub", site.links.github], ["Portofolio", site.links.portfolio], ["LinkedIn", site.links.linkedin]]) {
    if (!url) continue;
    const startY = y;
    const text = `${label}: ${url}`;
    line(text, 8, false, undefined, headerWidth);
    pdf.link(margin, startY - 3, Math.min(headerWidth, pdf.getTextWidth(text)), 4, { url });
  }
  if (hasPhoto) y = Math.max(y, 52);
  if (includeProfile) { section("Profil"); line([data.hero.lead, data.hero.description].filter(Boolean).join(" ")); }
  const journey = published(data.journey).reverse();
  if (journey.length) { section("Pengalaman"); journey.forEach(x => entry(x.title, [x.place, x.period].filter(Boolean).join(" | "), x.description, x.details || [])); }
  const projects = published(data.projects);
  if (projects.length) { section("Proyek"); projects.forEach(x => entry(x.title, [x.role, x.period].filter(Boolean).join(" | "), x.summary, [...(x.contributions || []), ...(x.link ? [`Tautan: ${x.link}`] : [])])); }
  const activities = published(data.activities);
  if (activities.length) { section("Organisasi dan publikasi"); activities.forEach(x => entry(x.title, [x.type, x.period].filter(Boolean).join(" | "), x.description, x.link ? [`Tautan: ${x.link}`] : [])); }
  const certificates = published(data.certifications);
  if (certificates.length) { section("Sertifikasi"); certificates.forEach(x => line(`${x.title} | ${x.issuer} | ${x.issued}`, 9)); }
  const skills = published(data.skills);
  if (skills.length) { section("Keahlian"); skills.forEach(x => line(`${x.label}: ${(x.items || []).join(", ")}`)); }
  const languages = published(data.languages);
  if (languages.length) { section("Bahasa"); languages.forEach(x => line(`${x.name}: ${x.level}`)); }
  pdf.save("Abdul-Wafa-CV.pdf");
}
