const seededRandom = function (seed: number) {
  const m = 2 ** 35 - 31;
  const a = 185852;
  let s = seed % m;
  return function () {
    return (s = (s * a) % m) / m;
  };
};

export const fetchAPI = function (date: Date): string[] {
  const result: string[] = [];
  // Using the day of the month as the seed means the same day always gives the same times.
  const random = seededRandom(date.getDate());

  for (let i = 17; i <= 23; i++) {
    // 50% chance for the hour
    if (random() < 0.5) {
      result.push(i + ":00");
    }
    // 50% chance for the half-hour
    if (random() < 0.5) {
      result.push(i + ":30");
    }
  }
  return result;
};

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const submitAPI = function (formData: any): boolean {
  console.log("Form submitted:", formData); // Added log for debugging visibility
  return true;
};
