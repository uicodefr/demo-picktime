import { PollChoice } from '@/model/poll-event/poll-choice.enum';

export interface PollUserChoiceModel {
  pollDateId: number;
  pollUserId: number;
  choice: PollChoice;
}
