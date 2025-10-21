'use client';
import styles from './page.module.scss';
import { AtSign } from 'lucide-react';
import { useMemo, useState } from 'react';

export class GeneralFormData {
  title = '';
  description = '';
  email = '';
  username = '';

  formIsValid = false;
  emailIsValid = false;
}

type GeneralPollFormProps = {
  readonly submitted: boolean;
  readonly editMode: boolean;
  readonly onFormChange: (formData: GeneralFormData) => void;
};

export default function GeneralPollForm({ submitted, editMode, onFormChange }: GeneralPollFormProps) {
  const [formData, setFormData] = useState(new GeneralFormData());

  const wasValidatedClassname = useMemo(() => {
    return submitted ? 'was-validated' : '';
  }, [submitted]);

  function onChangeInputForm(event: React.ChangeEvent<HTMLInputElement> | React.ChangeEvent<HTMLTextAreaElement>) {
    const newFormData = {
      ...formData,
      [event.target.name]: event.target.value,
      formIsValid: event.target.form?.checkValidity() ?? false,
    };

    if (event.target.name === 'email') {
      newFormData.emailIsValid = event.target.validity.valid ?? event.target.validity.valueMissing;
    }
    setFormData(newFormData);
    onFormChange(newFormData);
  }

  let helpForTitle = <p className="help">&nbsp;</p>;
  if (submitted && !formData.title) {
    helpForTitle = <p className="help is-danger">The poll title is required</p>;
  }

  let helpForEmail = <p className="help">&nbsp;</p>;
  if (submitted && !formData.email) {
    helpForEmail = <p className="help is-danger">Your email is required</p>;
  } else if (submitted && formData.email && !formData.emailIsValid) {
    helpForEmail = <p className="help is-danger">Your email is invalid</p>;
  }

  return (
    <div className={`${styles.generalForm} ${wasValidatedClassname}`}>
      <form className="columns">
        <div className="column">
          <div className="field has-help">
            <label className="label" htmlFor="pollTitleForm">
              Poll title *
            </label>
            <div className="control">
              <input
                id="pollTitleForm"
                className="input"
                type="text"
                required={true}
                minLength={1}
                maxLength={100}
                placeholder="What's the occassion?"
                name="title"
                value={formData.title}
                onChange={onChangeInputForm}
              />
            </div>
            {helpForTitle}
          </div>
          <div className="field">
            <label className="label" htmlFor="pollDescriptionForm">
              Poll description
            </label>
            <div className="control">
              <textarea
                id="pollDescriptionForm"
                className="input"
                maxLength={1000}
                placeholder="You can add here others details"
                name="description"
                value={formData.description}
                onChange={onChangeInputForm}
              />
            </div>
          </div>
        </div>
        <div className="column">
          <div className="field has-help">
            <label className="label" htmlFor="yourEmailForm">
              Your email *
            </label>
            <div className="control has-icons-left">
              <input
                id="yourEmailForm"
                disabled={editMode}
                required={true}
                maxLength={100}
                className="input"
                type="email"
                pattern="\S+@\S+\.\S+"
                placeholder="name@mail.com (will be hidden)"
                name="email"
                value={formData.email}
                onChange={onChangeInputForm}
              />
              <span className="icon is-left">
                <AtSign />
              </span>
            </div>
            {helpForEmail}
          </div>
          <div className="field">
            <label className="label" htmlFor="yourNameForm">
              Your name
            </label>
            <div className="control">
              <input
                id="yourNameForm"
                className="input"
                type="text"
                maxLength={100}
                placeholder="Your name to inform others users"
                name="username"
                value={formData.username}
                onChange={onChangeInputForm}
              />
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
