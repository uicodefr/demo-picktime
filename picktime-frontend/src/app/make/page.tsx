'use client';

import styles from './page.module.scss';
import AddDateForm from '@/app/make/add-date-form';
import GeneralPollForm, { GeneralFormData } from '@/app/make/general-poll-form';
import { Check } from 'lucide-react';
import { useMemo, useRef, useState } from 'react';
import CreationDateList from './creation-date-list';
import { useClickOutside } from '@/hook/click-outside.hook';
import { PollEventSaveModel } from '@/model/poll-event/poll-event-save.model';
import { pollUtil } from '@/util/poll.util';
import { pollEventService } from '@/service/poll-event.service';
import { PollDateEditModel } from '@/model/poll-event/poll-date.model';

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
  const [isValidGeneralForm, setIsValidGeneralForm] = useState(false);
  const [saveInProgress, setSaveInProgress] = useState(false);

  const [pollDateKeyCounter, setPollDateKeyCounter] = useState(0);
  const [pollDateList, setPollDateList] = useState(new Array<PollDateEditModel>());
  const [selectedPollDate, setSelectedPollDate] = useState<PollDateEditModel | null>(null);

  const isValidForSave = useMemo(() => {
    return isValidGeneralForm && pollDateList.length > 0;
  }, [isValidGeneralForm, pollDateList]);

  function onGeneralFormChange(formData: GeneralFormData) {
    generalFormData.current = formData;
    setIsValidGeneralForm(!!generalFormData.current?.formIsValid);
  }

  function onAddPollDate(newPollDate: PollDateEditModel) {
    const newPollDateList = [...pollDateList];

    newPollDate.keyIndex = pollDateKeyCounter + 1;

    pollUtil.pushDateSorted(newPollDateList, newPollDate);
    setPollDateList(newPollDateList);
    setPollDateKeyCounter(pollDateKeyCounter + 1);
  }

  function onUpdatePollDate(updatePollDate: PollDateEditModel) {
    const newPollDateList = [...pollDateList];

    const updateIndex = newPollDateList.findIndex((element) => element.keyIndex === updatePollDate.keyIndex);
    if (updateIndex !== -1) {
      newPollDateList[updateIndex] = updatePollDate;
      setPollDateList(newPollDateList);
    }
    onSelectPollDate(null);
  }

  function onSelectPollDate(pollDate: PollDateEditModel | null) {
    setSelectedPollDate(pollDate);
  }

  function onRemovePollDate(pollDate: PollDateEditModel) {
    const newPollDateList = [...pollDateList];
    const removeIndex = newPollDateList.indexOf(pollDate);
    if (removeIndex != -1) {
      newPollDateList.splice(removeIndex, 1);
      setPollDateList(newPollDateList);
    }
  }

  function onClickSave() {
    setSubmitted(true);
    if (isValidForSave) {
      setSaveInProgress(true);
      pollEventService
        .createPollEvent(
          new PollEventSaveModel({
            title: generalFormData.current?.title,
            description: generalFormData.current?.description,
            creatorEmail: generalFormData.current?.email,
            creatorName: generalFormData.current?.username,
            pollDates: pollDateList.map((pollDate) => pollDate.toSaveModel()),
          })
        )
        .then((result) => {
          console.log('ICI =>', result);
        })
        .finally(() => {
          setSaveInProgress(false);
        });
    }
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
          submitted={submitted}
          pollDateList={pollDateList}
          selectedPollDate={selectedPollDate}
          onSelectPollDate={onSelectPollDate}
          onRemovePollDate={onRemovePollDate}
        />
      </div>

      <div className={styles.buttonForm}>
        {saveInProgress ? (
          <button type="button" className="button is-success is-medium is-loading">
            Saving in progress...
          </button>
        ) : (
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
        )}
      </div>
    </div>
  );
}
