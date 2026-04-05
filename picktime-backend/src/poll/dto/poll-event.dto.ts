import { PollEventEntity } from '../entity/poll-event.entity';
import { PollDateDto, PollDateDtoConverter } from './poll-date.dto';
import { PollUserDto, PollUserDtoConverter } from './poll-user.dto';

export class PollEventDto {
    key!: string;

    title!: string;
    description!: string | null;
    creatorEmail!: string;
    creatorName!: string | null;

    createdAt!: Date;
    updatedAt!: Date;

    users!: PollUserDto[];
    pollDates!: PollDateDto[];
}

export class PollEventDtoConverter {
    private constructor() {}

    static mapFull(eventEntity: PollEventEntity): PollEventDto {
        return {
            key: eventEntity.key,

            title: eventEntity.title,
            description: eventEntity.description,
            creatorEmail: eventEntity.creatorEmail,
            creatorName: eventEntity.creatorName,

            createdAt: eventEntity.createdAt,
            updatedAt: eventEntity.updatedAt,

            users: eventEntity.users.map(PollUserDtoConverter.map),
            pollDates: eventEntity.pollDates.map(PollDateDtoConverter.map),
        };
    }
}
