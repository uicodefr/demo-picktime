'use client';

import styles from './page.module.scss';
import { PollDateModel } from '@/model/poll-date.model';
import AddDateForm from '@/app/make/add-date-form';
import GeneralPollForm, { GeneralFormData } from '@/app/make/general-poll-form';
import { Check } from 'lucide-react';
import { useRef, useState } from 'react';
import CreationDateList from './creation-date-list';

export default function Make() {
  const generalFormData = useRef<GeneralFormData>(null);
  const [editMode, setEditMode] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isValidForSave, setIsValidForSave] = useState(false);
  const [pollDateList, setPollDateList] = useState(new Array<PollDateModel>());

  function onAddPollDate(newPollDate: PollDateModel) {
    const newPollDateList = [...pollDateList];

    newPollDate.sortIndex = newPollDateList.length;
    newPollDateList.push(newPollDate);

    setPollDateList(newPollDateList);
    checkValidForSave();
  }

  function onClickSave() {
    setSubmitted(true);
  }

  function onGeneralFormChange(formData: GeneralFormData) {
    generalFormData.current = formData;
    checkValidForSave();
  }

  function checkValidForSave() {
    setIsValidForSave(
      !!generalFormData.current?.formIsValid && pollDateList.length > 1
    );
  }

  return (
    <div className="container">
      <h1 className={styles.makeTitle}>
        {editMode ? 'Poll Modification' : 'Poll Creation'}
      </h1>
      <hr className={styles.hrTitle} />

      <GeneralPollForm
        submitted={submitted}
        editMode={editMode}
        onFormChange={onGeneralFormChange}
      />

      <hr className={styles.formSeparator} />

      <div className={styles.datesForm}>
        <AddDateForm onAddPollDate={onAddPollDate} />
        <CreationDateList pollDateList={pollDateList} />
      </div>

      <div className={styles.buttonForm}>
        <button
          type="button"
          className="button is-success is-medium"
          disabled={submitted && !isValidForSave}
          onClick={onClickSave}
        >
          <span className="icon mr-1">
            <Check />
          </span>
          Save
        </button>
      </div>
    </div>
  );
}
