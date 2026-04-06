'use client';

import { PollChoice } from '@/model/poll-event/poll-choice.enum';
import { useMemo, useState } from 'react';
import { mapClassName, mapIcon } from '@/ui/poll/poll-choice-mapping';
import { AnimatePresence, motion } from 'motion/react';
import styles from './poll-choice.module.scss';

type PollChoiceButtonProps = {
  readonly choice: PollChoice;
  readonly onSelectChoice: (newChoice: PollChoice) => void;
};

export default function PollChoiceButton({ choice, onSelectChoice }: PollChoiceButtonProps) {
  const [isOpenOtherChoices, setOpenOtherChoices] = useState(false);

  const currentChoiceClassNames = useMemo(() => {
    return `${styles.choiceBtn} ${mapClassName(choice)}`;
  }, [choice]);

  const otherChoices = useMemo(() => {
    return [PollChoice.NO, PollChoice.UNKNOW, PollChoice.YES_IF_NEEDED, PollChoice.YES].filter((c) => c !== choice);
  }, [choice]);

  function clickOtherChoice(otherChoice: PollChoice) {
    setOpenOtherChoices(false);
    onSelectChoice(otherChoice);
  }

  return (
    <div className={styles.pollChoiceButton} onMouseLeave={() => setOpenOtherChoices(false)}>
      <div className={styles.choiceBtnDiv}>
        <button
          type="button"
          className={currentChoiceClassNames}
          onClick={() => setOpenOtherChoices(!isOpenOtherChoices)}
          onMouseEnter={() => setOpenOtherChoices(true)}
        >
          {mapIcon(choice)}
        </button>
        <AnimatePresence>
          {isOpenOtherChoices && (
            <motion.div
              className={styles.otherChoiceDiv}
              initial={{ y: -10, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 0, opacity: 0 }}
            >
              {otherChoices.map((oc) => (
                <button
                  key={`other-${oc}`}
                  type="button"
                  className={`${styles.choiceBtn} small ${mapClassName(oc)}`}
                  onClick={() => clickOtherChoice(oc)}
                >
                  {mapIcon(oc)}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
