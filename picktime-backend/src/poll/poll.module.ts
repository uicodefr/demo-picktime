import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PollController } from './poll.controller';
import { PollEventService } from './poll-event.service';
import { PollEventEntity } from './entity/poll-event.entity';
import { PollDateEntity } from './entity/poll-date.entity';
import { PollUserEntity } from './entity/poll-user.entity';
import { PollUserChoiceEntity } from './entity/poll-user-choice.entity';
import { PollEventRepository } from './repository/poll-event.repository';
import { PollUserService } from './poll-user.service';

@Module({
    imports: [
        TypeOrmModule.forFeature([PollEventEntity]),
        TypeOrmModule.forFeature([PollDateEntity]),
        TypeOrmModule.forFeature([PollUserEntity]),
        TypeOrmModule.forFeature([PollUserChoiceEntity]),
    ],
    controllers: [PollController],
    providers: [PollEventRepository, PollEventService, PollUserService],
})
export class PollModule {}
