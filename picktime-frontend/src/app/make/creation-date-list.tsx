import styles from './page.module.scss';
import { X } from 'lucide-react';
import { PollDateModel } from '@/model/poll-date.model';
import { AnimatePresence, motion } from 'motion/react';
import { formatterUtil } from '@/util/formatter.util';
import { MouseEvent } from 'react';

type CreationDateListProps = {
  readonly pollDateList: PollDateModel[];
  readonly selectedPollDate: PollDateModel | null;
  readonly onSelectPollDate: (pollDate: PollDateModel) => void;
  readonly onRemovePollDate: (pollDate: PollDateModel) => void;
};

export default function CreationDateList({
  pollDateList,
  selectedPollDate,
  onSelectPollDate,
  onRemovePollDate,
}: CreationDateListProps) {
  function getSelectedClassname(keyIndex: number): string {
    return keyIndex === selectedPollDate?.keyIndex ? styles.selected : '';
  }

  function onRemoveClick(event: MouseEvent<HTMLButtonElement>, pollDate: PollDateModel) {
    // Stop propagation to not activate 'onPollUnitClick'
    event.stopPropagation();
    onRemovePollDate(pollDate);
  }

  function onPollUnitClick(pollDate: PollDateModel) {
    onSelectPollDate(pollDate);
  }

  return (
    <div className={styles.listDateForm}>
      <AnimatePresence>
        {pollDateList.map((pollDate) => (
          <motion.div
            key={pollDate.keyIndex}
            className={`${styles.dateUnit} ${getSelectedClassname(pollDate.keyIndex)}`}
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            onClick={() => onPollUnitClick(pollDate)}
          >
            <button
              type="button"
              title="Remove"
              className={`button is-small ${styles.dateUnitBtn}`}
              onClick={(e) => onRemoveClick(e, pollDate)}
            >
              <span className={styles.dateUnitBtnIcon}>
                <X width={16} />
              </span>
            </button>
            <div className={styles.dateUnitLabel}>{formatterUtil.formatDate(pollDate.date)}</div>
            <div>
              <em>{pollDate.period}</em>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
