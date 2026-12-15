const published = (items = []) => items.filter(item => item.published !== false).sort((a, b) => (a.sortOrder || 0) - (b.sortOrder || 0));

export async function downloadResume(site, data, { includeProfile = true } = {}) {
  const { jsPDF } = await import("jspdf");
  const pdf = new jsPDF({ unit: "mm", format: "a4" });
  const margin = 20, width = 170, bottom = 279;
  let y = 21;
  const clean = value => String(value || "").replace(/[\u2013\u2014]/g, "-").replace(/[\u2018\u2019]/g, "'").replace(/\u00b7/g, "|");
  const ensure = height => { if (y + height > bottom) { pdf.addPage(); y = 21; } };
  const line = (value, size = 9.5, bold = false, color = [30, 30, 30], maxWidth = width) => {
    if (!value) return;
    pdf.setFont("helvetica", bold ? "bold" : "normal"); pdf.setFontSize(size); pdf.setTextColor(...color);
    const lines = pdf.splitTextToSize(clean(value), maxWidth);
    const leading = size * .47;
    for (const text of lines) { ensure(leading); pdf.text(text, margin, y); y += leading; }
  };
  const section = title => {
    ensure(25); y += 3;
    line(title.toUpperCase(), 10, true);
    pdf.setDrawColor(150, 150, 150); pdf.setLineWidth(.2);
    pdf.line(margin, y - 1.5, margin + width, y - 1.5); y += 2;
  };
  const entry = (title, meta, description, details = []) => {
    ensure(20); line(title, 10, true); line(meta, 9, false, [75, 75, 75]);
    if (description) { y += 1; line(description); }
    details.forEach(detail => line(`- ${detail}`)); y += 3;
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
      const size = Math.min(image.naturalWidth, image.naturalHeight);
      ctx.drawImage(image, (image.naturalWidth - size) / 2, 0, size, size, 0, 0, 400, 400);
      pdf.addImage(canvas.toDataURL("image/jpeg", .9), "JPEG", 160, 17, 30, 30);
      hasPhoto = true;
    } catch (error) { console.warn("Foto CV tidak dapat dimuat", error); }
  }
  const headerWidth = hasPhoto ? 134 : width;
  line(site.identity.name, 20, true, undefined, headerWidth); y += 1;
  if (includeProfile) line(data.hero.eyebrow, 10.5, true, undefined, headerWidth);
  line([site.contact.location, site.contact.email, site.contact.phone].filter(Boolean).join(" | "), 9, false, undefined, headerWidth);
  line(site.links.github, 9, false, undefined, headerWidth);
  if (hasPhoto) y = Math.max(y, 50);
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
