import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PollController } from './poll.controller';
import { PollService } from './poll.service';
import { PollEventEntity } from './entity/poll-event.entity';
import { PollDateEntity } from './entity/poll-date.entity';
import { PollUserEntity } from './entity/poll-user.entity';
import { PollDateChoiceEntity } from './entity/poll-date-choice.entity';

Module({
    imports: [
        TypeOrmModule.forFeature([PollEventEntity]),
        TypeOrmModule.forFeature([PollDateEntity]),
        TypeOrmModule.forFeature([PollUserEntity]),
        TypeOrmModule.forFeature([PollDateChoiceEntity]),
    ],
    controllers: [PollController],
    providers: [PollService],
});
export class PollModule {}
