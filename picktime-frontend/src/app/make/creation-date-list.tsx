import styles from './page.module.scss';
import { X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { formatterUtil } from '@/util/formatter.util';
import { MouseEvent } from 'react';
import { PollDateEditModel } from '@/model/poll-event/poll-date.model';

type CreationDateListProps = {
  readonly submitted: boolean;
  readonly pollDateList: PollDateEditModel[];
  readonly selectedPollDate: PollDateEditModel | null;
  readonly onSelectPollDate: (pollDate: PollDateEditModel) => void;
  readonly onRemovePollDate: (pollDate: PollDateEditModel) => void;
};

export default function CreationDateList({
  submitted,
  pollDateList,
  selectedPollDate,
  onSelectPollDate,
  onRemovePollDate,
}: CreationDateListProps) {
  function getSelectedClassname(keyIndex: number): string {
    return keyIndex === selectedPollDate?.keyIndex ? styles.selected : '';
  }

  function onRemoveClick(event: MouseEvent<HTMLButtonElement>, pollDate: PollDateEditModel) {
    // Stop propagation to not activate 'onPollUnitClick'
    event.stopPropagation();
    onRemovePollDate(pollDate);
  }

  function onPollUnitClick(pollDate: PollDateEditModel) {
    onSelectPollDate(pollDate);
  }

  return (
    <>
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
              <div className={styles.dateUnitLabel}>
                <div>{formatterUtil.formatDate(pollDate.date)}</div>
                <div>
                  <em>{formatterUtil.formatDateShort(pollDate.date)}</em>
                </div>
              </div>
              <div className={`mt-2 ${styles.datePeriodLabel}`}>{pollDate.period}</div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      {submitted && pollDateList.length === 0 && (
        <div className="help is-danger has-text-centered mt-2">You should add at least one date</div>
      )}
    </>
  );
}
