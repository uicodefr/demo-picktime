import { PollChoice } from '@/model/poll-event/poll-choice.enum';
import { PollEventModel } from '@/model/poll-event/poll-event.model';
import { PollUserModel } from '@/model/poll-event/poll-user.model';
import PollChoiceDisplay from '@/ui/poll/poll-choice-display';

type PollTableUserProps = {
  readonly pollEvent: PollEventModel;
  readonly pollUser: PollUserModel;
};

export default function PollTableUser({ pollEvent, pollUser }: PollTableUserProps) {
  const choicesMap = new Map(pollUser.choices.map((c) => [c.pollDateId, c.choice]));

  return (
    <tr>
      <td align="right">{pollUser.username}</td>
      {pollEvent.pollDates.map((d) => (
        <td key={d.id}>
          <PollChoiceDisplay choice={choicesMap.get(d.id) ?? PollChoice.UNKNOW} />
        </td>
      ))}
    </tr>
  );
}
