export class PollEventSaveModel {
  title: string = '';
  description: string | null = '';
  creatorEmail: string = '';
  creatorName: string | null = '';

  pollDates: PollDateSaveModel[] = [];

  constructor(data?: Partial<PollEventSaveModel>) {
    if (data) {
      Object.assign(this, data);
    }
  }
}

export class PollDateSaveModel {
  id: number | null = null;
  date: string = '';
  period: string | null = '';

  constructor(data?: Partial<PollDateSaveModel>) {
    if (data) {
      Object.assign(this, data);
    }
  }
}

export class PollEventCreatedModel {
  key: string = '';
  title: string = '';
}
