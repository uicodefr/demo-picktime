import { PollUserChoiceModel } from '@/model/poll-event/poll-user-choice.model';

export interface PollUserModel {
  id: number;
  username: string;
  choices: PollUserChoiceModel[];
}
