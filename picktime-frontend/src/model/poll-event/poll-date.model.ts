import { PollDateSaveModel } from './poll-event-save.model';

export class PollDateModel {
  readonly id: number = -1;
  date: string = '';
  period: string = '';
}

export class PollDateEditModel extends PollDateModel {
  keyIndex: number = 0;

  constructor(data?: Partial<PollDateEditModel>) {
    super();
    if (data) {
      Object.assign(this, data);
    }
  }

  toSaveModel(): PollDateSaveModel {
    return new PollDateSaveModel({ id: this.id, date: this.date, period: this.period });
  }
}
