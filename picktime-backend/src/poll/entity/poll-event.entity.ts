import {
    BeforeInsert,
    BeforeUpdate,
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
    id!: number;

    @Column({ name: 'key', nullable: false, unique: true, length: '50' })
    key!: string;

    @Column({ name: 'admin_key', nullable: false, length: '30' })
    adminKey!: string;

    @Column({ name: 'title', nullable: false, length: '100' })
    title!: string;

    @Column({ name: 'description', type: 'varchar', nullable: true, length: '1000' })
    description!: string | null;

    @Column({ name: 'creator_email', nullable: false, length: '100' })
    creatorEmail!: string;

    @Column({ name: 'creator_name', type: 'varchar', nullable: true, length: '100' })
    creatorName!: string | null;

    @VersionColumn()
    version!: number;

    @CreateDateColumn({ name: 'created_at' })
    createdAt!: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt!: Date;

    @OneToMany(() => PollUserEntity, (user) => user.event, { eager: true })
    users!: PollUserEntity[];

    @OneToMany(() => PollDateEntity, (date) => date.event, { eager: true, cascade: true })
    pollDates!: PollDateEntity[];

    constructor(data?: Partial<PollEventEntity>) {
        if (data) {
            Object.assign(this, data);
        }
    }

    @BeforeInsert()
    @BeforeUpdate()
    replaceEmptyStringAsNull() {
        if (this.description === '') {
            this.description = null;
        }
        if (this.creatorName === '') {
            this.creatorName = null;
        }
    }
}
