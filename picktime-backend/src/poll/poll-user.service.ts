import { Injectable, Logger } from '@nestjs/common';
import { PollEventRepository } from './repository/poll-event.repository';
import { InjectRepository } from '@nestjs/typeorm';
import { PollDateEntity } from './entity/poll-date.entity';
import { Repository } from 'typeorm';

@Injectable()
export class PollUserService {
    private readonly logger = new Logger(PollUserService.name);

    constructor(
        private readonly pollEventRepository: PollEventRepository,
        @InjectRepository(PollDateEntity) private readonly pollDateRepository: Repository<PollDateEntity>,
    ) {}

    toto() {
        this.logger.log('toto', this.pollEventRepository, this.pollDateRepository);
    }
}
