export function isValidBooking(start, end, now = new Date()) {
  const startsAt = new Date(start);
  const endsAt = new Date(end);
  return !Number.isNaN(startsAt.getTime()) && endsAt > startsAt && startsAt > now;
}

export const isValidRepeat = (weeks) => Number.isInteger(Number(weeks)) && weeks >= 1 && weeks <= 4;
