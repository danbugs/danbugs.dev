// Post dates are plain calendar days, so they are printed in UTC: a reader west of Greenwich must not see the day before.
export const day = (d: Date) => d.toLocaleDateString('en-CA', { year: 'numeric', month: 'short', day: 'numeric', timeZone: 'UTC' });
