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
import { PollUserChoiceEntity } from './poll-user-choice.entity';

@Entity({ name: 'poll_user' })
export class PollUserEntity {
    @PrimaryGeneratedColumn({ name: 'id' })
    id!: number;

    @Column({ name: 'username', nullable: false, length: 50 })
    username!: string;

    @VersionColumn()
    version!: number;

    @CreateDateColumn({ name: 'created_at' })
    createdAt!: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt!: Date;

    @ManyToOne(() => PollEventEntity, (event) => event.users, { nullable: false })
    @JoinColumn({ name: 'event_id' })
    @Index()
    event!: PollEventEntity;

    @OneToMany(() => PollUserChoiceEntity, (choice) => choice.user, { eager: true, cascade: true })
    choices!: PollUserChoiceEntity[];

    constructor(data?: Partial<PollUserEntity>) {
        if (data) {
            Object.assign(this, data);
        }
    }
}
