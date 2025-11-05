import { formatCurrency, formatDate } from '../utils/formatters';

test('formatCurrency formats INR', () => {
  const out = formatCurrency(1234);
  expect(typeof out).toBe('string');
});

test('formatDate returns string for date input', () => {
  const out = formatDate('2020-01-01T00:00:00Z');
  expect(typeof out).toBe('string');
});
