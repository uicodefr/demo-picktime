import {
    Column,
    CreateDateColumn,
    Entity,
    Index,
    JoinColumn,
    ManyToOne,
    OneToMany,
    PrimaryGeneratedColumn,
} from 'typeorm';
import { PollEventEntity } from './poll-event.entity';
import { PollDateChoiceEntity } from './poll-date-choice.entity';

@Entity({ name: 'poll_date' })
export class PollDateEntity {
    @PrimaryGeneratedColumn({ name: 'id' })
    id: number;

    @Column({ name: 'date', nullable: false, length: 10 })
    date: string;

    @Column({ name: 'period', nullable: true, length: 25 })
    period: string;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @ManyToOne(() => PollEventEntity, (event) => event.users, { nullable: false })
    @JoinColumn({ name: 'event_id' })
    @Index()
    event: PollEventEntity;

    @OneToMany(() => PollDateChoiceEntity, (choice) => choice.pollDate, { eager: true })
    choices: PollDateChoiceEntity[];
}
