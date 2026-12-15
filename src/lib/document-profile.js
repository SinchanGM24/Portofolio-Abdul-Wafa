export const documentProfiles = {
  all: {
    label: "Semua peran",
    eyebrow: "Front-End Developer | QA | System Analyst",
    lead: "Lulusan Teknik Informatika yang berfokus pada pengembangan antarmuka, analisis sistem, dan quality assurance untuk aplikasi web.",
    description: "Saya mengembangkan antarmuka menggunakan React, Next.js, TypeScript, dan Tailwind CSS. Pengalaman dalam pengembangan front-end dan analisis sistem, serta pembelajaran quality assurance, membantu saya memahami kebutuhan pengguna, alur sistem, implementasi, dan kualitas aplikasi.",
  },
  frontend: {
    label: "Front-End Developer",
    eyebrow: "Front-End Developer",
    lead: "Lulusan Teknik Informatika yang berfokus pada pengembangan antarmuka aplikasi web.",
    description: "Saya mengembangkan antarmuka menggunakan React, Next.js, TypeScript, dan Tailwind CSS, dengan memperhatikan kebutuhan pengguna dan alur sistem agar aplikasi dapat digunakan secara nyata.",
  },
  qa: {
    label: "QA",
    eyebrow: "Quality Assurance (QA)",
    lead: "Lulusan Teknik Informatika yang tertarik pada quality assurance dan kualitas aplikasi web.",
    description: "Pembelajaran QA serta pengalaman dalam pengembangan front-end dan analisis sistem membantu saya memahami kebutuhan pengguna, alur aplikasi, dan hal-hal yang perlu diperhatikan dalam pengujian.",
  },
  analyst: {
    label: "System Analyst",
    eyebrow: "System Analyst",
    lead: "Lulusan Teknik Informatika yang berfokus pada analisis kebutuhan dan pengembangan sistem informasi berbasis web.",
    description: "Pengalaman sebagai System Analyst dan Front-End Developer membantu saya memahami kebutuhan pengguna, proses bisnis, dan alur sistem, serta menerjemahkannya menjadi antarmuka yang dapat digunakan secara nyata.",
  },
};

export function withDocumentProfile(data, focus = "all") {
  const { eyebrow, lead, description } = documentProfiles[focus] || documentProfiles.all;
  return { ...data, hero: { ...data.hero, eyebrow, lead, description } };
}
