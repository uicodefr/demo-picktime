import { describe, expect, test } from 'vitest';
import { pollUtil } from './poll.util';
import { PollDateSaveModel } from '@/model/poll-event/poll-event-save.model';

describe('PollUtil', () => {
  test('pushSorted empty', () => {
    const pollDateList = new Array<PollDateSaveModel>();
    const pollDateToAdd = new PollDateSaveModel({ date: '2025-10-17', period: '' });

    pollUtil.pushDateSorted(pollDateList, pollDateToAdd);
    expect(pollDateList).toEqual([pollDateToAdd]);
  });

  test('pushSorted last', () => {
    const pollDateList = new Array<PollDateSaveModel>();
    const first = new PollDateSaveModel({ date: '2025-10-12', period: '' });
    const second = new PollDateSaveModel({ date: '2025-10-15', period: '' });
    pollDateList.push(first, second);

    const pollDateToAdd = new PollDateSaveModel({ date: '2025-10-17', period: '' });

    pollUtil.pushDateSorted(pollDateList, pollDateToAdd);
    expect(pollDateList).toEqual([first, second, pollDateToAdd]);
  });

  test('pushSorted simple', () => {
    const pollDateList = new Array<PollDateSaveModel>();
    const first = new PollDateSaveModel({ date: '2025-10-12', period: '' });
    const second = new PollDateSaveModel({ date: '2025-10-15', period: '' });
    const fourth = new PollDateSaveModel({ date: '2025-10-20', period: '' });
    const fifth = new PollDateSaveModel({ date: '2025-10-24', period: '' });
    pollDateList.push(first, second, fourth, fifth);

    const pollDateToAdd = new PollDateSaveModel({ date: '2025-10-17', period: '' });

    pollUtil.pushDateSorted(pollDateList, pollDateToAdd);
    expect(pollDateList).toEqual([first, second, pollDateToAdd, fourth, fifth]);
  });

  test('pushSorted complex 1', () => {
    const pollDateList = new Array<PollDateSaveModel>();
    const first = new PollDateSaveModel({ date: '2025-10-16', period: 'full day' });
    const second = new PollDateSaveModel({ date: '2025-10-17', period: 'morning' });
    const fourth = new PollDateSaveModel({ date: '2025-10-18', period: 'morning' });
    const fifth = new PollDateSaveModel({ date: '2025-10-18', period: 'afternoon' });
    pollDateList.push(first, second, fourth, fifth);

    const pollDateToAdd = new PollDateSaveModel({ date: '2025-10-17', period: 'afternoon' });

    pollUtil.pushDateSorted(pollDateList, pollDateToAdd);
    expect(pollDateList).toEqual([first, second, pollDateToAdd, fourth, fifth]);
  });

  test('pushSorted complex 2', () => {
    const pollDateList = new Array<PollDateSaveModel>();
    const first = new PollDateSaveModel({ date: '2025-10-23', period: '' });
    const second = new PollDateSaveModel({ date: '2025-10-24', period: 'morning' });
    const third = new PollDateSaveModel({ date: '2025-10-24', period: 'afternoon' });
    const fifth = new PollDateSaveModel({ date: '2025-10-25', period: 'afternoon' });
    pollDateList.push(first, second, third, fifth);

    const pollDateToAdd = new PollDateSaveModel({ date: '2025-10-24', period: 'evening' });

    pollUtil.pushDateSorted(pollDateList, pollDateToAdd);
    expect(pollDateList).toEqual([first, second, third, pollDateToAdd, fifth]);
  });
});
