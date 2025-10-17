'use client';

import styles from './page.module.scss';
import { PollDateModel } from '@/model/poll-date.model';
import AddDateForm from '@/app/make/add-date-form';
import GeneralPollForm, { GeneralFormData } from '@/app/make/general-poll-form';
import { Check } from 'lucide-react';
import { useRef, useState } from 'react';
import CreationDateList from './creation-date-list';
import { useClickOutside } from '@/hook/click-outside.hook';

export default function Make() {
  const generalFormData = useRef<GeneralFormData>(null);
  const datesFormRef = useRef<HTMLDivElement>(null);
  useClickOutside(datesFormRef, () => {
    if (selectedPollDate) {
      setSelectedPollDate(null);
    }
  });

  const [editMode, setEditMode] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [isValidForSave, setIsValidForSave] = useState(false);

  const [pollDateKeyCounter, setPollDateKeyCounter] = useState(0);
  const [pollDateList, setPollDateList] = useState(new Array<PollDateModel>());
  const [selectedPollDate, setSelectedPollDate] = useState<PollDateModel | null>(null);

  function onGeneralFormChange(formData: GeneralFormData) {
    generalFormData.current = formData;
    checkValidForSave();
  }

  function onAddPollDate(newPollDate: PollDateModel) {
    const newPollDateList = [...pollDateList];

    newPollDate.keyIndex = pollDateKeyCounter + 1;

    PollDateModel.pushSorted(newPollDateList, newPollDate);
    setPollDateList(newPollDateList);
    setPollDateKeyCounter(pollDateKeyCounter + 1);
    checkValidForSave();
  }

  function onUpdatePollDate(updatePollDate: PollDateModel) {
    const newPollDateList = [...pollDateList];

    const updateIndex = newPollDateList.findIndex((element) => element.keyIndex === updatePollDate.keyIndex);
    if (updateIndex !== -1) {
      newPollDateList[updateIndex] = updatePollDate;
      setPollDateList(newPollDateList);
    }
    onSelectPollDate(null);
  }

  function onSelectPollDate(pollDate: PollDateModel | null) {
    setSelectedPollDate(pollDate);
  }

  function onRemovePollDate(pollDate: PollDateModel) {
    const newPollDateList = [...pollDateList];
    const removeIndex = newPollDateList.indexOf(pollDate);
    if (removeIndex != -1) {
      newPollDateList.splice(removeIndex, 1);
      setPollDateList(newPollDateList);
    }
  }

  function checkValidForSave() {
    setIsValidForSave(!!generalFormData.current?.formIsValid && pollDateList.length > 1);
  }

  function onClickSave() {
    setSubmitted(true);
  }

  return (
    <div className="container">
      <h1 className={styles.makeTitle}>{editMode ? 'Poll Modification' : 'Poll Creation'}</h1>
      <hr className={styles.hrTitle} />

      <GeneralPollForm submitted={submitted} editMode={editMode} onFormChange={onGeneralFormChange} />

      <div className={styles.datesForm} ref={datesFormRef}>
        <AddDateForm
          pollDateToUpdate={selectedPollDate}
          onAddPollDate={onAddPollDate}
          onUpdatePollDate={onUpdatePollDate}
          onCancelUpdate={() => onSelectPollDate(null)}
        />
        <CreationDateList
          pollDateList={pollDateList}
          selectedPollDate={selectedPollDate}
          onSelectPollDate={onSelectPollDate}
          onRemovePollDate={onRemovePollDate}
        />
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
          <span>Save</span>
        </button>
      </div>
    </div>
  );
}
