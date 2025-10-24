'use client';

import styles from './page.module.scss';
import { useEffect, useMemo, useState } from 'react';
import { Pen, Plus, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { PollDateEditModel } from '@/model/poll-event/poll-date.model';

class DateFormData {
  date = '';
  period = '';
}

type AddDateFormPropsType = {
  readonly pollDateToUpdate: PollDateEditModel | null;
  readonly onAddPollDate: (newPollDate: PollDateEditModel) => void;
  readonly onUpdatePollDate: (pollDate: PollDateEditModel) => void;
  readonly onCancelUpdate: () => void;
};

export default function AddDateForm({
  pollDateToUpdate,
  onAddPollDate,
  onUpdatePollDate,
  onCancelUpdate,
}: AddDateFormPropsType) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState(new DateFormData());

  const wasValidatedClassname = useMemo(() => {
    return submitted ? 'was-validated' : '';
  }, [submitted]);

  const isUpdateMode = useMemo(() => !!pollDateToUpdate, [pollDateToUpdate]);

  useEffect(() => {
    if (pollDateToUpdate) {
      setFormData({
        date: pollDateToUpdate.date,
        period: pollDateToUpdate.period ?? '',
      });
    } else {
      setFormData(new DateFormData());
    }
  }, [pollDateToUpdate]);

  function onChangeInputForm(event: React.ChangeEvent<HTMLInputElement>) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  function onClickAdd() {
    if (!formData.date) {
      setSubmitted(true);
      return;
    }

    const pollDate = new PollDateEditModel({ date: formData.date, period: formData.period });
    onAddPollDate(pollDate);
    setFormData(new DateFormData());
    setSubmitted(false);
  }

  function OnClickUpdate() {
    if (pollDateToUpdate) {
      onUpdatePollDate(new PollDateEditModel({ ...pollDateToUpdate, period: formData.period }));
      setSubmitted(false);
    } else {
      onCancelUpdate();
    }
  }

  function OnClickCancel() {
    onCancelUpdate();
    setSubmitted(false);
  }

  return (
    <div className={` ${styles.addDateForm} ${wasValidatedClassname}`}>
      <div className="columns">
        <div className="field px-4 column">
          <label className="label" htmlFor="dateForm">
            Date *
          </label>
          <div className="control">
            <input
              id="dateForm"
              className="input"
              type="date"
              disabled={isUpdateMode}
              required={true}
              placeholder="date"
              name="date"
              value={formData.date}
              onChange={onChangeInputForm}
            />
          </div>
        </div>
        <div className="field px-4 column">
          <label className="label" htmlFor="periodForm">
            Time or period (Optional)
          </label>
          <div className="control">
            <input
              id="periodForm"
              className="input"
              type="text"
              maxLength={30}
              placeholder="8h, 8h-10h, evening"
              name="period"
              value={formData.period}
              onChange={onChangeInputForm}
            />
          </div>
        </div>

        <AnimatePresence>
          {!isUpdateMode && (
            <motion.div
              className="px-4 column is-align-content-flex-end mb-3"
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
            >
              <div className="control">
                <button type="button" className="button is-rounded" onClick={onClickAdd}>
                  <span className="icon is-small mr-1">
                    <Plus width={20} />
                  </span>
                  <span>Add</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isUpdateMode && (
            <motion.div
              className="px-4 column is-flex is-flex-direction-row is-align-content-flex-end mb-3"
              initial={{ y: -50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
            >
              <div className="is-align-content-flex-end">
                <div className="control">
                  <button type="button" className="button is-rounded" onClick={OnClickUpdate}>
                    <span className="icon is-small mr-1">
                      <Pen width={20} />
                    </span>
                    <span>Update</span>
                  </button>
                </div>
              </div>

              <div className="ml-4 is-align-content-flex-end">
                <div className="control">
                  <button type="button" className="button is-rounded" onClick={OnClickCancel}>
                    <span className="icon is-small mr-1">
                      <X width={20} />
                    </span>
                    <span>Cancel</span>
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
