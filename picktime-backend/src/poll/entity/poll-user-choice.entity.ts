import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';
import { PollDateEntity } from './poll-date.entity';
import { PollUserEntity } from './poll-user.entity';
import { PollChoice } from 'src/poll/poll-choice.enum';

@Entity({ name: 'poll_user_choice' })
export class PollUserChoiceEntity {
    @PrimaryColumn({ name: 'poll_date_id' })
    pollDateId!: number;

    @PrimaryColumn({ name: 'poll_user_id' })
    pollUserId!: number;

    @ManyToOne(() => PollDateEntity, (date) => date.choices, { nullable: false })
    @JoinColumn({ name: 'poll_date_id' })
    @Index()
    pollDate!: PollDateEntity;

    @ManyToOne(() => PollUserEntity, (user) => user.choices, { nullable: false, lazy: true })
    @JoinColumn({ name: 'poll_user_id' })
    @Index()
    user!: Promise<PollUserEntity>;

    @Column({ name: 'choice', type: 'smallint', enum: PollChoice, nullable: false })
    choice!: PollChoice;

    constructor(data?: Partial<PollUserChoiceEntity>) {
        if (data) {
            Object.assign(this, data);
        }
    }
}
