import { DataSource, Repository } from 'typeorm';
import { PollEventEntity } from '../entity/poll-event.entity';
import { Injectable } from '@nestjs/common';

@Injectable()
export class PollEventRepository extends Repository<PollEventEntity> {
    constructor(readonly dataSource: DataSource) {
        super(PollEventEntity, dataSource.createEntityManager());
    }

    async findOneOnlyKeys(key: string): Promise<{ key: string; adminKey: string } | null | undefined> {
        return this.createQueryBuilder('pe')
            .select(['pe.key', 'pe.adminKey'])
            .where('pe.key = :key', { key })
            .getRawOne();
    }
}
