import { PollDateModel } from '@/model/poll-event/poll-date.model';
import { PollUserModel } from '@/model/poll-event/poll-user.model';

export interface PollEventModel {
  key: string;

  title: string;
  description: string | null;
  creatorEmail: string;
  creatorName: string | null;

  createdAt: string;
  updatedAt: string;

  users: PollUserModel[];
  pollDates: PollDateModel[];
}
