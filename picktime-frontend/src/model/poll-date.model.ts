export class PollDateModel {
  public id: number | null;
  public date: string;
  public period: string;
  public sortIndex: number = 0;

  private constructor(id: number | null, date: string, period: string) {
    this.id = id;
    this.date = date;
    this.period = period;
  }

  public static make(date: string, period: string): PollDateModel {
    return new PollDateModel(null, date, period);
  }

  public static sortPollDateList(pollDateList: PollDateModel[]) {
    pollDateList.sort((a, b) => {
      return a.date.localeCompare(b.date);
    });
    pollDateList.forEach((value, index) => {
      value.sortIndex = index;
    });
  }
}
