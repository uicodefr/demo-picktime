import { PollChoice } from 'src/poll/poll-choice.enum';
import { PollUserChoiceEntity } from '../entity/poll-user-choice.entity';

export class PollUserChoiceDto {
    pollDateId!: number;
    pollUserId!: number;
    choice!: PollChoice;
}

export class PollUserChoiceDtoConverter {
    static map(choiceEntity: PollUserChoiceEntity): PollUserChoiceDto {
        return {
            pollDateId: choiceEntity.pollDateId,
            pollUserId: choiceEntity.pollUserId,
            choice: choiceEntity.choice,
        };
    }
}
