export class PollDateModel {
  public readonly id: number | null;
  public date: string;
  public period: string;

  public keyIndex = 0;

  private constructor(id: number | null, date: string, period: string) {
    this.id = id;
    this.date = date;
    this.period = period;
  }

  public static make(date: string, period: string): PollDateModel {
    return new PollDateModel(null, date, period);
  }

  public static pushSorted(
    pollDateList: PollDateModel[],
    pollDateToAdd: PollDateModel
  ) {
    let validSort = false;
    let index = pollDateList.length - 1;
    while (index >= 0 && !validSort) {
      validSort =
        pollDateList[index].date.localeCompare(pollDateToAdd.date) > 0;
      if (!validSort) {
        index--;
      }
    }

    if (index >= 0) {
      pollDateList.splice(index, 0, pollDateToAdd);
    } else {
      pollDateList.push(pollDateToAdd);
    }

    pollDateList.sort((a, b) => {
      return a.date.localeCompare(b.date);
    });
  }
}
