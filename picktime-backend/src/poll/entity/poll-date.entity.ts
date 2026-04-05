import {
    BeforeInsert,
    BeforeUpdate,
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
import { PollUserChoiceEntity } from './poll-user-choice.entity';
import { Transform } from 'class-transformer';

@Entity({ name: 'poll_date' })
export class PollDateEntity {
    @PrimaryGeneratedColumn({ name: 'id' })
    id!: number;

    @Column({ name: 'date', type: 'date', nullable: false })
    @Transform(({ value }) => value as string, { toClassOnly: true })
    date!: string;

    @Column({ name: 'period', type: 'varchar', nullable: true, length: 30 })
    period!: string | null;

    @CreateDateColumn({ name: 'created_at' })
    createdAt!: Date;

    @ManyToOne(() => PollEventEntity, (event) => event.users, { nullable: false })
    @JoinColumn({ name: 'event_id' })
    @Index()
    event!: PollEventEntity;

    @OneToMany(() => PollUserChoiceEntity, (choice) => choice.pollDate)
    choices!: Promise<PollUserChoiceEntity[]>;

    constructor(data?: Partial<PollDateEntity>) {
        if (data) {
            Object.assign(this, data);
        }
    }

    @BeforeInsert()
    @BeforeUpdate()
    replaceEmptyStringAsNull() {
        if (this.period === '') {
            this.period = null;
        }
    }
}
