import {
    Column,
    CreateDateColumn,
    Entity,
    Index,
    JoinColumn,
    ManyToOne,
    OneToMany,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
    VersionColumn,
} from 'typeorm';
import { PollEventEntity } from './poll-event.entity';
import { PollDateChoiceEntity } from './poll-date-choice.entity';

@Entity({ name: 'poll_user' })
export class PollUserEntity {
    @PrimaryGeneratedColumn({ name: 'id' })
    id: number;

    @Column({ name: 'username', nullable: false, length: 40 })
    username: string;

    @VersionColumn()
    version: number;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;

    @ManyToOne(() => PollEventEntity, (event) => event.users, { nullable: false })
    @JoinColumn({ name: 'event_id' })
    @Index()
    event: PollEventEntity;

    @OneToMany(() => PollDateChoiceEntity, (choice) => choice.user, { lazy: true })
    choices: Promise<PollDateChoiceEntity[]>;
}
