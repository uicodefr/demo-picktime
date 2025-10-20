import { Column, Entity, Index, JoinColumn, ManyToOne, PrimaryColumn } from 'typeorm';
import { PollDateEntity } from './poll-date.entity';
import { PollUserEntity } from './poll-user.entity';

@Entity({ name: 'poll_date_choice' })
export class PollDateChoiceEntity {
    @PrimaryColumn({ name: 'poll_date_id' })
    pollDateId: number;

    @PrimaryColumn({ name: 'poll_user_id' })
    pollUserId: number;

    @ManyToOne(() => PollDateEntity, (date) => date.choices, { nullable: false })
    @JoinColumn({ name: 'poll_date_id' })
    @Index()
    pollDate: PollDateEntity;

    @ManyToOne(() => PollUserEntity, (user) => user.choices, { nullable: false })
    @JoinColumn({ name: 'poll_user_id' })
    @Index()
    user: PollUserEntity;

    @Column({ name: 'toto', nullable: false })
    value: number;
}
