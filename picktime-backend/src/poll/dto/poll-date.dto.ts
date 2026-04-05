import { PollDateEntity } from '../entity/poll-date.entity';

export class PollDateDto {
    id!: number;
    date!: string;
    period!: string | null;
}

export class PollDateDtoConverter {
    private constructor() {}

    static map(dateEntity: PollDateEntity): PollDateDto {
        return {
            id: dateEntity.id,
            date: dateEntity.date,
            period: dateEntity.period,
        };
    }
}
