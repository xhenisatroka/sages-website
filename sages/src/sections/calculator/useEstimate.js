/**
 * Hours-saved model shared by the Home teaser and the full calculator page.
 * Keep the maths here so both always agree with the assumptions shown on /calculator.
 */
export const HOURS_PER_WEEK = 40;

export function estimate({ monthlyHours, hourlyRate, share }) {
  const hours = Math.max(0, monthlyHours) * 12 * Math.min(1, Math.max(0, share));
  return {
    hours,
    money: hours * Math.max(0, hourlyRate),
    weeks: hours / HOURS_PER_WEEK,
  };
}
