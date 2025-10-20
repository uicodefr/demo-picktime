import { PollDateModel } from './poll-date.model';

export class PollEvent {
  public readonly id: number | null;
  public dates: PollDateModel[];

  private constructor(id: number | null, dates: PollDateModel[]) {
    this.id = id;
    this.dates = dates;
  }
}
