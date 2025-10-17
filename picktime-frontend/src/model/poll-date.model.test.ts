import { describe, expect, test } from 'vitest';
import { PollDateModel } from './poll-date.model';

describe('PollDateModel', () => {
  test('pushSorted empty', () => {
    const pollDateList = new Array<PollDateModel>();
    const pollDateToAdd = PollDateModel.make('2025-10-17', '');

    PollDateModel.pushSorted(pollDateList, pollDateToAdd);
    expect(pollDateList).toEqual([pollDateToAdd]);
  });

  test('pushSorted last', () => {
    const pollDateList = new Array<PollDateModel>();
    const first = PollDateModel.make('2025-10-12', '');
    const second = PollDateModel.make('2025-10-15', '');
    pollDateList.push(first, second);

    const pollDateToAdd = PollDateModel.make('2025-10-17', '');

    PollDateModel.pushSorted(pollDateList, pollDateToAdd);
    expect(pollDateList).toEqual([first, second, pollDateToAdd]);
  });

  test('pushSorted simple', () => {
    const pollDateList = new Array<PollDateModel>();
    const first = PollDateModel.make('2025-10-12', '');
    const second = PollDateModel.make('2025-10-15', '');
    const fourth = PollDateModel.make('2025-10-20', '');
    const fifth = PollDateModel.make('2025-10-24', '');
    pollDateList.push(first, second, fourth, fifth);

    const pollDateToAdd = PollDateModel.make('2025-10-17', '');

    PollDateModel.pushSorted(pollDateList, pollDateToAdd);
    expect(pollDateList).toEqual([first, second, pollDateToAdd, fourth, fifth]);
  });

  test('pushSorted complex 1', () => {
    const pollDateList = new Array<PollDateModel>();
    const first = PollDateModel.make('2025-10-16', 'full day');
    const second = PollDateModel.make('2025-10-17', 'morning');
    const fourth = PollDateModel.make('2025-10-18', 'morning');
    const fifth = PollDateModel.make('2025-10-18', 'afternoon');
    pollDateList.push(first, second, fourth, fifth);

    const pollDateToAdd = PollDateModel.make('2025-10-17', 'afternoon');

    PollDateModel.pushSorted(pollDateList, pollDateToAdd);
    expect(pollDateList).toEqual([first, second, pollDateToAdd, fourth, fifth]);
  });

  test('pushSorted complex 2', () => {
    const pollDateList = new Array<PollDateModel>();
    const first = PollDateModel.make('2025-10-23', '');
    const second = PollDateModel.make('2025-10-24', 'morning');
    const third = PollDateModel.make('2025-10-24', 'afternoon');
    const fifth = PollDateModel.make('2025-10-25', 'afternoon');
    pollDateList.push(first, second, third, fifth);

    const pollDateToAdd = PollDateModel.make('2025-10-24', 'evening');

    PollDateModel.pushSorted(pollDateList, pollDateToAdd);
    expect(pollDateList).toEqual([first, second, third, pollDateToAdd, fifth]);
  });
});
