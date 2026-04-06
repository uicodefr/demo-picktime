import { PollDateSaveModel } from '@/model/poll-event/poll-event-save.model';

export interface PollDateModel {
  id: number;
  date: string;
  period: string | null;
}

export class PollDateEditModel implements PollDateModel {
  keyIndex: number = 0;
  id: number = -1;
  date: string = '';
  period: string = '';

  constructor(data?: Partial<PollDateEditModel>) {
    if (data) {
      Object.assign(this, data);
    }
  }

  toSaveModel(): PollDateSaveModel {
    return new PollDateSaveModel({ id: this.id, date: this.date, period: this.period });
  }
}
