import { PollChoice } from '@/model/poll-event/poll-choice.enum';
import { PollUserSaveModel } from '@/model/poll-event/poll-user-save.model';
import { PollUserModel } from '@/model/poll-event/poll-user.model';
import { proxy } from 'valtio';

export const pollChoiceStore = proxy({
  userId: 0,
  username: '',
  pollChoices: {} as Record<number, PollChoice>,

  // == Getters ==
  getPollChoice(pollDateId: number): PollChoice {
    return this.pollChoices[pollDateId] ?? PollChoice.UNKNOW;
  },
  choicesToSaveModel(): PollUserSaveModel {
    return {
      userId: this.userId,
      username: this.username,
      choices: Object.entries(this.pollChoices).map(([pollDateId, choice]) => {
        return {
          pollDateId: Number(pollDateId),
          choice,
        };
      }),
    };
  },

  // == Actions ==
  init(pollUser: PollUserModel) {
    this.userId = pollUser.id;
    this.username = pollUser.username;

    this.pollChoices = {};
    pollUser.choices.forEach((puc) => {
      this.pollChoices[puc.pollDateId] = puc.choice;
    });
  },

  setUsername(username: string) {
    this.username = username;
  },

  setPollChoice(pollDateId: number, choice: PollChoice): void {
    this.pollChoices[pollDateId] = choice;
  },
});
