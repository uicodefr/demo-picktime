import { PollChoice } from '@/model/poll-event/poll-choice.enum';
import { PollEventModel } from '@/model/poll-event/poll-event.model';
import PollChoiceDisplay from '@/ui/poll/poll-choice-display';
import { pollTableHelper } from '@/app/view/[slug]/poll-table.helper';
import styles from './page.module.scss';

type PollTableResumeProps = {
  readonly pollEvent: PollEventModel;
};

export default function PollTableResume({ pollEvent }: PollTableResumeProps) {
  const choicesResumeMap = pollTableHelper.makeChoicesResumeMap(pollEvent);
  const bestChoiceId = pollTableHelper.getBestChoiceId(pollEvent, choicesResumeMap);

  function getMainChoice(pollDateId: number): PollChoice | null {
    const countMap = choicesResumeMap.get(pollDateId);
    if (!countMap) {
      return null;
    }

    if ((countMap.get(PollChoice.YES) ?? 0) > 0) {
      return PollChoice.YES;
    }
    if ((countMap.get(PollChoice.YES_IF_NEEDED) ?? 0) > 0) {
      return PollChoice.YES_IF_NEEDED;
    }
    if ((countMap.get(PollChoice.NO) ?? 0) > 0) {
      return PollChoice.NO;
    }
    return null;
  }

  function getCountChoice(pollDateId: number, choice: PollChoice): number {
    const countMap = choicesResumeMap.get(pollDateId);
    if (!countMap) {
      return 0;
    }
    return countMap.get(choice) ?? 0;
  }

  return (
    <tr className={styles.pollTableResume}>
      <td align="center">{pollEvent.users.length} voters</td>
      {pollEvent.pollDates.map((d) => {
        const mainChoice = getMainChoice(d.id);
        let mainCount = 0;
        let secondaryCount = 0;
        if (mainChoice) {
          mainCount = getCountChoice(d.id, mainChoice);
          if (mainChoice === PollChoice.YES) {
            secondaryCount = getCountChoice(d.id, PollChoice.YES_IF_NEEDED) ?? 0;
          }
        }

        return (
          <td key={d.id} className="p-0">
            <div className={`${styles.tdResume} ${bestChoiceId === d.id ? 'bestChoice' : ''}`}>
              {mainChoice && (
                <>
                  <span className={`${styles.spanResume} ${mainChoice === PollChoice.YES ? styles.mainYesCount : ''}`}>
                    <span className="mr-1">{mainCount}</span> <PollChoiceDisplay choice={mainChoice} />
                  </span>
                  {secondaryCount > 0 && (
                    <span className={styles.spanResume}>
                      ( <span className={`mr-1 ${styles.secondaryCount}`}>{secondaryCount}</span>
                      <PollChoiceDisplay choice={PollChoice.YES_IF_NEEDED} size={20} />)
                    </span>
                  )}
                </>
              )}
            </div>
          </td>
        );
      })}
    </tr>
  );
}
