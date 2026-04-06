import { PollEventModel } from '@/model/poll-event/poll-event.model';
import { pollTableHelper } from '@/app/view/[slug]/poll-table.helper';
import { formatterUtil } from '@/util/formatter.util';
import PollTableForm from '@/app/view/[slug]/poll-table-form';
import { userService } from '@/service/user.service';
import PollTableUser from '@/app/view/[slug]/poll-table-user';
import PollTableResume from '@/app/view/[slug]/poll-table-resume';
import styles from './page.module.scss';

type PollTableProps = {
  readonly pollEvent: PollEventModel;
};

export default async function PollTable({ pollEvent }: PollTableProps) {
  const headDateList = pollTableHelper.computeHeadDateList(pollEvent);
  const headPeriodList = pollEvent.pollDates.map((d) => ({
    id: d.id,
    period: d.period,
  }));
  const hasFilledPeriod = headPeriodList.some((p) => !!p.period);

  const currentUserId = await userService.getUserIdForPollEvent(pollEvent.key);
  const otherUsers = pollEvent.users.filter((u) => u.id !== currentUserId);

  return (
    <div className={`table-container ${styles.pollTableDiv}`}>
      <table className={`table is-bordered is-striped ${styles.pollTable}`}>
        <thead>
          <tr>
            <th></th>
            {headDateList.map((d) => (
              <th key={d.id} colSpan={d.colspan}>
                {formatterUtil.formatDateShort(d.date)}
              </th>
            ))}
          </tr>
          {hasFilledPeriod && (
            <tr>
              <th></th>
              {headPeriodList.map((d) => (
                <th key={d.id}>{d.period}</th>
              ))}
            </tr>
          )}
        </thead>
        <tbody>
          <PollTableForm pollEvent={pollEvent} />
          {otherUsers.map((pollUser) => (
            <PollTableUser key={pollUser.id} pollEvent={pollEvent} pollUser={pollUser} />
          ))}
          <PollTableResume pollEvent={pollEvent} />
        </tbody>
      </table>
    </div>
  );
}
