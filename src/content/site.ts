/**
 * Single source of truth for personal details and links.
 * Personal details and links shown across the site.
 */
export const site = {
  name: "Aye Chan Moe",
  initials: "ACM",
  discipline: "Product Design × Technology",
  degree: "Information Technology",
  school: "James Cook University",
  designerId: "ACM-001",
  status: "Open to opportunities",
  location: "Singapore · International",
  portrait: "/portrait.jpg",

  links: {
    email: "alexiawin007@gmail.com",
    linkedin: "https://www.linkedin.com/in/aye-chan-moe-alexia",
    github: "https://github.com/alexiamoe",
    resume: "/resume.pdf", // drop your résumé PDF in /public
  },

  workspace: ["Figma", "JavaScript", "Python", "Kotlin", "HTML / CSS", "Supabase"],
};

export const nav = [
  { no: "01", label: "Work", href: "/#work" },
  { no: "02", label: "Process", href: "/#process" },
  { no: "03", label: "About", href: "/#about" },
  { no: "04", label: "Playground", href: "/#playground" },
  { no: "05", label: "Contact", href: "/#contact" },
];
