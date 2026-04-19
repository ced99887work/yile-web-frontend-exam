export const toPositiveInt = (value: unknown, fallback: number) => {
  const num = Number(value);
  return Number.isInteger(num) && num > 0 ? num : fallback;
};

export const toNonNegativeInt = (value: unknown, fallback = 0) => {
  const num = Number(value);
  return Number.isInteger(num) && num >= 0 ? num : fallback;
};

export const toStringValue = (value: unknown) => {
  return typeof value === 'string' ? value.trim() : '';
};
