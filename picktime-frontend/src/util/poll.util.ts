import { PollDateSaveModel } from '@/model/poll-event/poll-event-save.model';

class PollUtil {
  pushDateSorted(pollDateList: PollDateSaveModel[], pollDateToAdd: PollDateSaveModel) {
    let validSort = false;
    let index = pollDateList.length - 1;
    while (index >= 0 && !validSort) {
      validSort = pollDateList[index].date.localeCompare(pollDateToAdd.date) > 0;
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

export const pollUtil = new PollUtil();
