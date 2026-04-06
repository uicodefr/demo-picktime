import { IsArray, IsNotEmpty, IsNumber, MaxLength } from 'class-validator';
import { PollUserEntity } from 'src/poll/entity/poll-user.entity';
import { PollChoice } from 'src/poll/poll-choice.enum';

export class PollUserSaveDto {
    @IsNumber()
    userId!: number;

    @IsNotEmpty()
    @MaxLength(50)
    username!: string;

    @IsArray()
    choices!: PollUserChoiceSaveDto[];
}

export class PollUserChoiceSaveDto {
    @IsNumber()
    pollDateId!: number;

    @IsNumber()
    choice!: PollChoice;
}

export class PollUserSaveDtoConverter {
    private constructor() {}

    static map(userEntity: PollUserEntity): PollUserSaveDto {
        return {
            userId: userEntity.id,
            username: userEntity.username,

            choices: userEntity.choices.map((c) => ({
                pollDateId: c.pollDateId,
                choice: c.choice,
            })),
        };
    }
}
