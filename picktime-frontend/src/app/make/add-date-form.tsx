'use client';

import styles from './page.module.scss';
import { useMemo, useState } from 'react';
import { Plus } from 'lucide-react';
import { PollDateModel } from '@/model/poll-date.model';

class DateFormData {
  date = '';
  period = '';
}

type AddDateFormPropsType = {
  readonly onAddPollDate: (newPollDate: PollDateModel) => void;
};

export default function AddDateForm({ onAddPollDate }: AddDateFormPropsType) {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState(new DateFormData());

  const wasValidatedClassname = useMemo(() => {
    return submitted ? 'was-validated' : '';
  }, [submitted]);

  function onChangeInputForm(event: React.ChangeEvent<HTMLInputElement>) {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  }

  function onClickAdd() {
    if (!formData.date) {
      setSubmitted(true);
      return;
    }

    const pollDate = PollDateModel.make(formData.date, formData.period);
    onAddPollDate(pollDate);
    setFormData(new DateFormData());
    setSubmitted(false);
  }

  return (
    <div className={`${styles.addDateForm} ${wasValidatedClassname}`}>
      <div className="field mx-4">
        <label className="label" htmlFor="dateForm">
          Date *
        </label>
        <div className="control">
          <input
            id="dateForm"
            className="input"
            type="date"
            required={true}
            placeholder="date"
            name="date"
            value={formData.date}
            onChange={onChangeInputForm}
          />
        </div>
      </div>
      <div className="field mx-4">
        <label className="label" htmlFor="periodForm">
          Time or period (Optional)
        </label>
        <div className="control">
          <input
            id="periodForm"
            className="input"
            type="text"
            placeholder="8h, 8h-10h, evening"
            name="period"
            value={formData.period}
            onChange={onChangeInputForm}
          />
        </div>
      </div>
      <div className="mx-4">
        <label className="label">&nbsp;</label>
        <div className="control">
          <button
            type="button"
            className="button is-rounded"
            onClick={onClickAdd}
          >
            <span className="icon is-small mr-1">
              <Plus />
            </span>
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
