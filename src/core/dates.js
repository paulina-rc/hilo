// Fechas en español y con la hora de Costa Rica, sin importar el dispositivo.
const TIME_ZONE = 'America/Costa_Rica';

const longDay = new Intl.DateTimeFormat('es-CR', {
  timeZone: TIME_ZONE,
  weekday: 'long',
  day: 'numeric',
  month: 'long',
});

/** 'Miércoles 30 de diciembre' */
export function formatLongDay(date = new Date()) {
  const text = longDay.format(date).replace(',', '');
  return text.charAt(0).toUpperCase() + text.slice(1);
}
