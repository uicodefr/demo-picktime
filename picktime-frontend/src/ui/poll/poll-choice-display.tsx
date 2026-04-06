import { PollChoice } from '@/model/poll-event/poll-choice.enum';
import { mapClassName, mapIcon } from '@/ui/poll/poll-choice-mapping';
import styles from './poll-choice.module.scss';

type PollChoiceDisplayProps = {
  readonly choice: PollChoice;
  readonly size?: number;
};

export default function PollChoiceDisplay({ choice, size }: PollChoiceDisplayProps) {
  return <div className={`${styles.pollChoiceDisplay} ${mapClassName(choice)}`}>{mapIcon(choice, size)}</div>;
}
