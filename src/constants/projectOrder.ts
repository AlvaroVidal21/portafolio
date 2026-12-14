// Orden en que se muestran los proyectos en la portada y en /proyecto.
// Un proyecto que no esté en la lista aparece al final.
const PROJECT_ORDER = [
  "05_bitacora_edo2026",
  "06_fraudops_sim",
  "02_automatizaciones_siaf",
  "03_job_tracker",
  "04_gastos_hogar",
];

const rank = (id: string) => {
  const index = PROJECT_ORDER.indexOf(id.toLowerCase());
  return index < 0 ? Number.MAX_SAFE_INTEGER : index;
};

export const sortProjects = <T extends { id: string }>(projects: T[]): T[] =>
  [...projects].sort((a, b) => rank(a.id) - rank(b.id));
