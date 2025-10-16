import styles from './page.module.scss';
import { X } from 'lucide-react';
import { PollDateModel } from '@/model/poll-date.model';

type CreationDateListProps = {
  readonly pollDateList: PollDateModel[];
};

export default function CreationDateList({
  pollDateList,
}: CreationDateListProps) {
  return (
    <div className={styles.listDateForm}>
      {pollDateList.map((pollDate) => (
        <div className={styles.dateUnit} key={pollDate.sortIndex}>
          <button
            type="button"
            title="Remove"
            className={`button is-danger is-light is-small ${styles.dateUnitBtn}`}
          >
            <span className={styles.dateUnitBtnIcon}>
              <X width={16} />
            </span>
          </button>
          test
          <div className={styles.dateUnitLabel}>{pollDate.date}</div>
          <div>
            <em>{pollDate.period}</em>
          </div>
        </div>
      ))}
    </div>
  );
}
