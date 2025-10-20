import {
    Column,
    CreateDateColumn,
    Entity,
    OneToMany,
    PrimaryGeneratedColumn,
    UpdateDateColumn,
    VersionColumn,
} from 'typeorm';
import { PollUserEntity } from './poll-user.entity';
import { PollDateEntity } from './poll-date.entity';

@Entity({ name: 'poll_event' })
export class PollEventEntity {
    @PrimaryGeneratedColumn({ name: 'id' })
    id: number;

    @Column({ name: 'key', nullable: false, unique: true, length: '50' })
    key: string;

    @Column({ name: 'admin_key', nullable: false, length: '30' })
    adminKey: string;

    @Column({ name: 'title', nullable: false })
    title: string;

    @Column({ name: 'description', nullable: false })
    description: string;

    @Column({ name: 'creator_email', nullable: false })
    creatorEmail: string;

    @Column({ name: 'creator_name', nullable: false })
    creatorName: string;

    @VersionColumn()
    version: number;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;

    @OneToMany(() => PollUserEntity, (user) => user.event, { eager: true })
    users: PollUserEntity[];

    @OneToMany(() => PollDateEntity, (date) => date.event, { eager: true })
    pollDates: PollDateEntity[];
}
