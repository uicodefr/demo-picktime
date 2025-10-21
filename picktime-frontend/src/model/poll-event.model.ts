import { PollDateModel } from './poll-date.model';

export class PollEvent {
  readonly id: number | null;
  dates: PollDateModel[];

  private constructor(id: number | null, dates: PollDateModel[]) {
    this.id = id;
    this.dates = dates;
  }
}
