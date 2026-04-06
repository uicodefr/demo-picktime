import { PollChoice } from '@/model/poll-event/poll-choice.enum';
import { PollDateModel } from '@/model/poll-event/poll-date.model';
import { PollEventModel } from '@/model/poll-event/poll-event.model';

export type HeadDateType = {
  id: number;
  date: string;
  colspan: number;
};

class PollTableHelper {
  public computeHeadDateList(pollEvent: PollEventModel) {
    return pollEvent.pollDates
      .map((d) => ({
        id: d.id,
        date: d.date,
        colspan: 1,
      }))
      .reduce((acc: Array<HeadDateType>, current: HeadDateType) => {
        const lastItem = acc.at(-1);
        if (lastItem?.date === current.date) {
          lastItem.colspan++;
        } else {
          acc.push(current);
        }
        return acc;
      }, [] as Array<HeadDateType>);
  }

  public makeChoicesResumeMap(pollEvent: PollEventModel): Map<number, Map<PollChoice, number>> {
    return pollEvent.users
      .flatMap((u) => u.choices)
      .map((c) => ({ id: c.pollDateId, choice: c.choice }))
      .reduce((previousMap, currentItem) => {
        let countChoiceMap = previousMap.get(currentItem.id);
        if (countChoiceMap) {
          const countValue = countChoiceMap.get(currentItem.choice) ?? 0;
          countChoiceMap.set(currentItem.choice, countValue + 1);
        } else {
          countChoiceMap = new Map<PollChoice, number>();
          countChoiceMap.set(currentItem.choice, 1);
          previousMap.set(currentItem.id, countChoiceMap);
        }

        return previousMap;
      }, new Map<number, Map<PollChoice, number>>());
  }

  public getBestChoiceId(
    pollEvent: PollEventModel,
    choicesResumeMap: Map<number, Map<PollChoice, number>>
  ): number | null {
    let bestPollDate: PollDateModel | null = null;
    let bestPollDateTotal: Map<PollChoice, number> | null = null;

    for (const pollDate of pollEvent.pollDates) {
      const pollDateTotal = choicesResumeMap.get(pollDate.id);
      if (!pollDateTotal) {
        continue;
      }

      const getChoiceCount = (map: Map<PollChoice, number> | null, choice: PollChoice) => map?.get(choice) ?? 0;

      const yesChoiceTotal = getChoiceCount(pollDateTotal, PollChoice.YES);
      const yesBestChoiceTotal = getChoiceCount(bestPollDateTotal, PollChoice.YES);
      const hasNotBestPoll = !bestPollDate || !bestPollDateTotal;
      const hasMoreYesIfChoice =
        getChoiceCount(pollDateTotal, PollChoice.YES_IF_NEEDED) >
        getChoiceCount(bestPollDateTotal, PollChoice.YES_IF_NEEDED);

      if (
        yesChoiceTotal > 0 &&
        (hasNotBestPoll ||
          yesChoiceTotal > yesBestChoiceTotal ||
          (yesChoiceTotal === yesBestChoiceTotal && hasMoreYesIfChoice))
      ) {
        bestPollDate = pollDate;
        bestPollDateTotal = pollDateTotal;
      }
    }

    return bestPollDate?.id ?? null;
  }
}

export const pollTableHelper = new PollTableHelper();
