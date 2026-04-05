import { PollUserEntity } from '../entity/poll-user.entity';
import { PollUserChoiceDto, PollUserChoiceDtoConverter } from './poll-user-choice.dto';

export class PollUserDto {
    id!: number;
    username!: string;

    choices!: PollUserChoiceDto[];
}

export class PollUserDtoConverter {
    private constructor() {}

    static map(userEntity: PollUserEntity): PollUserDto {
        return {
            id: userEntity.id,
            username: userEntity.username,

            choices: userEntity.choices.map(PollUserChoiceDtoConverter.map),
        };
    }
}
