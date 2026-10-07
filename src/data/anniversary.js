// Personaliza aquí el contenido que se compartirá al publicar.
// Los cambios del editor de la página se guardan solo en ese navegador.
export const defaults = {
  startDate: '2025-10-07',
  names: 'Elizabeth & Eduardo',
  letter: 'Elizabeth,\n\nSi este año fuera una serie, volvería a verla desde el primer capítulo. No porque todo haya sido perfecto, sino porque en ella estás tú.\n\nQuise reunir estos recuerdos para regalarte algo que no se queda en una fecha: un lugar al que podamos volver y decir «mira todo lo que hemos vivido». Detrás de cada foto hay un instante nuestro, y eso es lo que lo hace especial.\n\nGracias por compartir tu tiempo, tu sonrisa y tu manera de ver la vida conmigo. Por ser parte de mis días y de esta historia que me hace tanta ilusión seguir escribiendo.\n\nNo sé cuántas fotos nos faltan por tomar. Sí sé que quiero seguir encontrándote en ellas. En los planes grandes y en los días sencillos. En las aventuras que imaginamos y en esas tardes en las que basta con estar juntos.\n\nEste es nuestro primer año. No el final de la historia: apenas nuestra primera temporada.\n\nTe amo. Y mi siguiente capítulo también lo quiero contigo.\n\nCon todo mi amor,\nEduardo',
  messages: [
    'Contigo comenzó una historia que quiero seguir contando.',
    'Mi parte favorita de cualquier día es compartirlo contigo.',
    'Me gusta la vida cuando nos encuentra juntos.',
    'Hay sonrisas que se quedan. La tuya es mi favorita.',
    'Qué bonito es tener a alguien con quien compartir lo sencillo.',
    'Si pudiera repetir un momento, elegiría uno contigo.',
    'Nuestro pequeño gran amor ya tiene tantos recuerdos.',
    'Todavía quedan muchas fotos por tomar y abrazos por dar.',
    'Mi lugar favorito sigue siendo a tu lado.',
    'Cada capítulo contigo merece guardarse.',
    'Lo bonito de nuestra historia es que continúa.',
    'Un año de nosotros. Y todas las temporadas que nos faltan.',
  ],
};
export const episodeTitles = [
  'El comienzo de nosotros', 'Mi persona favorita', 'Qué bonito coincidir',
  'Tu sonrisa, mi lugar', 'Las pequeñas cosas', 'Volvería a elegirte',
  'Nuestro pequeño gran amor', 'Más capítulos contigo', 'Siempre a tu lado',
  'Lo que somos juntos', 'Todo lo que viene', 'Un año de nosotros',
];
// The rendered season is fixed to the confirmed calendar months, independent
// of personal edits to the anniversary countdown date.
export const seasonMonth = index => new Intl.DateTimeFormat('es', { month: 'long', year: 'numeric' }).format(new Date(2025, 9 + index, 1));
// Calendar dates are evaluated in Guatemala, including when viewed abroad.
export function anniversaryGreeting(now = new Date()) {
  const parts = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Guatemala', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(now);
  const value = type => parts.find(part => part.type === type).value;
  const today = `${value('year')}-${value('month')}-${value('day')}`;
  if (today === '2026-10-07') return 'Hoy cumplimos un año. Feliz aniversario, mi amor.';
  if (today === '2026-10-06') return 'Mañana cumplimos un año. La sorpresa empieza aquí.';
  return 'Un año de nosotros. Y tantas historias por vivir.';
}
export function validDate(value) {
  if (typeof value !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const date = new Date(value + 'T00:00:00Z');
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value;
}
export function getDates(startDate) {
  const [year, month, day] = startDate.split('-').map(Number);
  const start = new Date(year, month - 1, day);
  const anniversary = new Date(year + 1, month - 1, Math.min(day, new Date(year + 1, month, 0).getDate()));
  return { start, anniversary };
}
export const dateLabel = (date) => date.toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' });
export function monthMilestone(startDate, number) {
  const [year, month, day] = startDate.split('-').map(Number);
  const lastDay = new Date(year, month - 1 + number + 1, 0).getDate();
  return dateLabel(new Date(year, month - 1 + number, Math.min(day, lastDay)));
}
