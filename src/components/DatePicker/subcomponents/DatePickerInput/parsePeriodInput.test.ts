import { parsePeriodInput } from './parsePeriodInput';

const april = new Date(2026, 3, 1);
const june = new Date(2026, 5, 2);

test('Пустые и частичные периоды сохраняют доступную границу', () => {
  expect(parsePeriodInput('', 'day')).toEqual([null, null, undefined, undefined]);
  expect(parsePeriodInput('01.04.2026 — __.__.____', 'day')).toEqual([april, null, undefined, undefined]);
  expect(parsePeriodInput('__.__.____ — 02.06.2026', 'day')).toEqual([null, june, undefined, undefined]);
  expect(parsePeriodInput('2 кв. 2026 — _ кв. ____', 'quarter')).toEqual([april, null, undefined, undefined]);
});

test('При перестановке границ смена остаётся со своей датой', () => {
  expect(parsePeriodInput('02.06.2026/2 — 01.04.2026/1', 'day', true)).toEqual([april, june, 1, 2]);
});

test('Невозможная дата сохраняет предыдущий период', () => {
  expect(parsePeriodInput('31.02.2026 — 02.06.2026', 'day', false, april, june)).toEqual([
    april,
    june,
    undefined,
    undefined
  ]);
});
