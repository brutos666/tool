export function parseDate(dateStr: string) {
  // Format DD/MM/YYYY HH:MM:SS
  const [date, time] = dateStr.split(' ');
  const [day, month, year] = date.split('/');
  const [hours, minutes, secondes] = time.split(':');

  return new Date(
    Number(year),
    Number(month) - 1,
    Number(day),
    Number(hours),
    Number(minutes),
    Number(secondes),
  );
}

export function convertToDelayDate(dateStr: string) {
  // Format DD/MM/YYYY HH:MM:SS
  const [date, time] = dateStr.split(' ');
  const [day, month, year] = date.split('/');
  const sinceDate = new Date(Number(year), Number(month) - 1, Number(day));

  const today = new Date();
  const startOfDay: Function = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());

  const diffDays = Math.round((startOfDay(today) - startOfDay(sinceDate)) / 86_400_000);

  if (diffDays === 0) return "Aujourd'hui";
  if (diffDays === 1) return 'Hier';
  if (diffDays > 1 && diffDays < 7) {
    return sinceDate.toLocaleDateString('fr-FR', { weekday: 'long' });
  }
  return (
    sinceDate.toLocaleDateString('fr-FR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    }) +
    ' ' +
    time
  );
}
