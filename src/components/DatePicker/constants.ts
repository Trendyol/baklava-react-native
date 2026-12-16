export const YEAR_RANGE_STEP = 10;
export const DEFAULT_MIN_YEAR = new Date().getFullYear() - 100;
export const DEFAULT_MAX_YEAR = new Date().getFullYear() + 100;

export const ShowPickerType = {
  MONTH: 0,
  YEAR: 1,
  NONE: 2,
} as const;

export type ShowPickerTypeValue =
  (typeof ShowPickerType)[keyof typeof ShowPickerType];
export const DEFAULT_NAME_OF_WEEKDAYS = [
  'Mon',
  'Tue',
  'Wed',
  'Thu',
  'Fri',
  'Sat',
  'Sun',
];
export const DEFAULT_NAME_OF_MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
export const DEFAULT_FIRST_DAY_OF_WEEK = 1;
export const DEFAULT_MONTH = 0;
export const DEFAULT_YEAR = 2025;
export const DEFAULT_MONTH_COUNT = 12;
export const DEFAULT_DAY_COUNT = 7;
export const DEFAULT_YEAR_RANGE = 15;
export const DEFAULT_YEAR_OFFSET = 7;
export const DEFAULT_DATE_FORMAT = 'yyyy-MM-dd';
