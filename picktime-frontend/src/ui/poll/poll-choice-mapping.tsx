import { PollChoice } from '@/model/poll-event/poll-choice.enum';
import { CircleQuestionMark, SquareCheck, SquareCheckBig, X } from 'lucide-react';

export function mapIcon(pollChoice: PollChoice, size?: number): React.JSX.Element {
  switch (pollChoice) {
    case PollChoice.NO:
      return <X size={size} />;
    case PollChoice.UNKNOW:
      return <CircleQuestionMark size={size} />;
    case PollChoice.YES_IF_NEEDED:
      return <SquareCheck size={size} />;
    case PollChoice.YES:
      return <SquareCheckBig size={size} />;
    default:
      return <></>;
  }
}

export function mapClassName(pollChoice: PollChoice): string {
  switch (pollChoice) {
    case PollChoice.NO:
      return 'noChoice';
    case PollChoice.UNKNOW:
      return 'unknowChoice';
    case PollChoice.YES_IF_NEEDED:
      return 'yesIfNeededChoice';
    case PollChoice.YES:
      return 'yesChoice';
    default:
      return '';
  }
}
