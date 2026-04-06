import { describe, it, expect } from 'vitest';
import { pollTableHelper } from './poll-table.helper';
import { PollChoice } from '@/model/poll-event/poll-choice.enum';
import { PollEventModel } from '@/model/poll-event/poll-event.model';
import { PollDateModel } from '@/model/poll-event/poll-date.model';

describe('PollTableHelper', () => {
  it('computeHeadDateList should regroup pollDates by date', () => {
    const mockPollEvent = {
      pollDates: [
        { id: 1, date: '2023-10-01' },
        { id: 2, date: '2023-10-01' },
        { id: 3, date: '2023-10-02' },
        { id: 4, date: '2023-10-03' },
      ],
    } as PollEventModel;

    const result = pollTableHelper.computeHeadDateList(mockPollEvent);

    expect(result).toHaveLength(3);
    expect(result[0]).toEqual({ id: 1, date: '2023-10-01', colspan: 2 });
    expect(result[1]).toEqual({ id: 3, date: '2023-10-02', colspan: 1 });
    expect(result[2]).toEqual({ id: 4, date: '2023-10-03', colspan: 1 });
  });

  it('computeHeadDateList should work with empty array', () => {
    const mockPollEvent = { pollDates: [] as PollDateModel[] } as PollEventModel;
    const result = pollTableHelper.computeHeadDateList(mockPollEvent);
    expect(result).toEqual([]);
  });

  it('makeChoicesResumeMap should build resumeMap by pollDateId and choice', () => {
    const mockPollEvent = {
      users: [
        {
          choices: [
            { pollDateId: 1, choice: PollChoice.YES },
            { pollDateId: 2, choice: PollChoice.NO },
          ],
        },
        {
          choices: [
            { pollDateId: 1, choice: PollChoice.YES },
            { pollDateId: 1, choice: PollChoice.YES_IF_NEEDED },
          ],
        },
      ],
    } as PollEventModel;

    const result = pollTableHelper.makeChoicesResumeMap(mockPollEvent);

    const mapDate1 = result.get(1);
    expect(mapDate1?.get(PollChoice.YES)).toBe(2);
    expect(mapDate1?.get(PollChoice.YES_IF_NEEDED)).toBe(1);

    const mapDate2 = result.get(2);
    expect(mapDate2?.get(PollChoice.NO)).toBe(1);
  });

  const mockPollDates = [
    { id: 10, date: 'D1' },
    { id: 20, date: 'D2' },
    { id: 30, date: 'D3' },
  ];

  it('getBestChoiceId should return the pollDate with more "YES"', () => {
    const resumeMap = new Map();
    resumeMap.set(10, new Map([[PollChoice.YES, 2]]));
    resumeMap.set(15, new Map([[PollChoice.YES_IF_NEEDED, 6]]));
    resumeMap.set(20, new Map([[PollChoice.YES, 5]]));

    const pollEvent = { pollDates: mockPollDates } as PollEventModel;
    expect(pollTableHelper.getBestChoiceId(pollEvent, resumeMap)).toBe(20);
  });

  it('getBestChoiceId should check "YES_IF_NEEDED" if the best "YES" are equals', () => {
    const resumeMap = new Map();
    resumeMap.set(
      10,
      new Map([
        [PollChoice.YES, 3],
        [PollChoice.YES_IF_NEEDED, 1],
      ])
    );
    resumeMap.set(
      15,
      new Map([
        [PollChoice.YES, 2],
        [PollChoice.NO, 15],
      ])
    );
    resumeMap.set(
      20,
      new Map([
        [PollChoice.YES, 3],
        [PollChoice.YES_IF_NEEDED, 4],
      ])
    );

    const pollEvent = { pollDates: mockPollDates } as PollEventModel;
    expect(pollTableHelper.getBestChoiceId(pollEvent, resumeMap)).toBe(20);
  });

  it('getBestChoiceId should return null if we have no "YES"', () => {
    const resumeMap = new Map();
    resumeMap.set(10, new Map([[PollChoice.NO, 10]]));
    resumeMap.set(15, new Map([[PollChoice.YES, 0]]));
    resumeMap.set(20, new Map([[PollChoice.YES_IF_NEEDED, 5]]));

    const pollEvent = { pollDates: mockPollDates } as PollEventModel;
    expect(pollTableHelper.getBestChoiceId(pollEvent, resumeMap)).toBeNull();
  });
});
