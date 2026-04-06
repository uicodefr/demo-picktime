import { PollChoice } from '@/model/poll-event/poll-choice.enum';

export interface PollUserSaveModel {
  userId: number;
  username: string;
  choices: PollUserChoiceSaveModel[];
}

export interface PollUserChoiceSaveModel {
  pollDateId: number;
  choice: PollChoice;
}
