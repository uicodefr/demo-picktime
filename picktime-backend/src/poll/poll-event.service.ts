import { ForbiddenException, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PollEventDto, PollEventDtoConverter } from './dto/poll-event.dto';
import { PollEventRepository } from './repository/poll-event.repository';
import { EventCheckStatusDto } from './dto/event-check-status.dto';
import { PollEventCreatedDto, PollEventSaveDto } from './dto/poll-event-save.dto';
import { PollEventEntity } from './entity/poll-event.entity';
import { PollUserEntity } from './entity/poll-user.entity';
import { PollDateEntity } from './entity/poll-date.entity';
import { keyGenerationUtil } from 'src/common/key-generation.util';
import { Repository } from 'typeorm';
import { InjectRepository } from '@nestjs/typeorm';
import { arrayUtil } from 'src/common/array.util';

@Injectable()
export class PollEventService {
    private readonly logger = new Logger(PollEventService.name);

    constructor(
        private readonly pollEventRepository: PollEventRepository,
        @InjectRepository(PollDateEntity) private readonly pollDateRepository: Repository<PollDateEntity>,
    ) {}

    async getPollEvent(key: string): Promise<PollEventDto> {
        const pollEventEntity = await this.pollEventRepository.findOneBy({ key });
        if (!pollEventEntity) {
            throw new NotFoundException('Poll event not found');
        }
        this.logger.debug(`Get PollEvent ${key}`);
        return PollEventDtoConverter.mapFull(pollEventEntity);
    }

    async getEventCheck(key: string, adminKey: string): Promise<EventCheckStatusDto> {
        const keyData = await this.pollEventRepository.findOneOnlyKeys(key);
        this.logger.debug(`Check PollEvent ${key}`);

        if (!keyData) {
            return { status: false, error: 'key not found' };
        }
        if (keyData.adminKey !== adminKey) {
            return { status: false, error: 'adminKey is incorrect' };
        }
        return { status: true, error: null };
    }

    async createPollEvent(creationDto: PollEventSaveDto): Promise<PollEventCreatedDto> {
        const key = keyGenerationUtil.generateKey(50);
        const adminKey = keyGenerationUtil.generateKey(30);

        let newPollEvent = new PollEventEntity({
            key,
            adminKey,
            title: creationDto.title,
            description: creationDto.description,
            creatorEmail: creationDto.creatorEmail,
            creatorName: creationDto.creatorName,
            users: new Array<PollUserEntity>(),
            pollDates: new Array<PollDateEntity>(),
        });
        newPollEvent.replaceEmptyStringAsNull();
        newPollEvent = await this.pollEventRepository.save(newPollEvent);

        const saveDatePromiseArray = new Array<Promise<PollDateEntity>>();
        for (const pollDate of creationDto.pollDates) {
            const newPollDate = new PollDateEntity({
                date: pollDate.date,
                period: pollDate.period,
                event: newPollEvent,
            });
            saveDatePromiseArray.push(this.pollDateRepository.save(newPollDate));
        }
        await Promise.all(saveDatePromiseArray);
        this.logger.log(`Create PollEvent ${newPollEvent.key}`);

        return { key: newPollEvent.key, title: newPollEvent.title };
    }

    async updatePollEvent(key: string, adminKey: string, modificationDto: PollEventSaveDto): Promise<PollEventDto> {
        const pollEventEntityOrNull = await this.pollEventRepository.findOneBy({ key });

        if (!pollEventEntityOrNull) {
            this.logger.warn('Fail to update : Poll Event not found for key');
            throw new NotFoundException('Poll event not found');
        }
        if (pollEventEntityOrNull.adminKey !== adminKey) {
            this.logger.warn('Fail to update : Admin key is invalid');
            throw new ForbiddenException('Admin key is invalid');
        }

        let pollEventEntity = pollEventEntityOrNull;
        pollEventEntity.title = modificationDto.title;
        pollEventEntity.description = modificationDto.description;
        pollEventEntity.creatorName = modificationDto.creatorName;

        const pollDateToDeleteArray = new Array<PollDateEntity>();
        const pollDatesDtoMap = new Map(
            modificationDto.pollDates.filter((pollDate) => pollDate.id).map((pollDate) => [pollDate.id, pollDate]),
        );

        for (const existingPollDate of pollEventEntity.pollDates) {
            const pollDateDto = pollDatesDtoMap.get(existingPollDate.id);
            if (pollDateDto) {
                // Update pollDates : just change the period
                existingPollDate.period = pollDateDto.period;
            } else {
                // Delete pollDates : add in the delete array
                pollDateToDeleteArray.push(existingPollDate);
            }
        }
        // Insert pollDates
        const pollDateToInsertArray = modificationDto.pollDates
            .filter((pollDate) => !pollDate.id)
            .map((pollDate) => {
                return new PollDateEntity({
                    date: pollDate.date,
                    period: pollDate.period,
                    event: pollEventEntity,
                });
            });

        arrayUtil.removeAllForElements(pollEventEntity.pollDates, pollDateToDeleteArray);
        pollEventEntity.pollDates.push(...pollDateToInsertArray);

        pollEventEntity = await this.pollEventRepository.save(pollEventEntity);
        this.logger.log(`Update PollEvent ${pollEventEntity.key}`);

        return PollEventDtoConverter.mapFull(pollEventEntity);
    }
}
