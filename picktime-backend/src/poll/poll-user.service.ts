import { BadRequestException, Injectable, Logger, NotFoundException } from '@nestjs/common';
import { PollEventRepository } from './repository/poll-event.repository';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PollUserSaveDto, PollUserSaveDtoConverter } from 'src/poll/dto/poll-user-save.dto';
import { PollUserChoiceEntity } from 'src/poll/entity/poll-user-choice.entity';
import { PollUserEntity } from 'src/poll/entity/poll-user.entity';

@Injectable()
export class PollUserService {
    private readonly logger = new Logger(PollUserService.name);

    constructor(
        private readonly pollEventRepository: PollEventRepository,
        @InjectRepository(PollUserEntity) private readonly pollUserRepository: Repository<PollUserEntity>,
    ) {}

    async saveUserChoices(pollKey: string, userSaveDto: PollUserSaveDto): Promise<PollUserSaveDto> {
        const pollEvent = await this.pollEventRepository.findOneBy({ key: pollKey });
        if (!pollEvent) {
            throw new NotFoundException('Poll event not found');
        }

        const existingPollEventDateIds = new Set(pollEvent.pollDates.map((pd) => pd.id));
        if (userSaveDto.choices.some((c) => !existingPollEventDateIds.has(c.pollDateId))) {
            throw new BadRequestException('PollDateId is not existing');
        }

        let pollUser = null;
        if (userSaveDto.userId) {
            const existingUser = pollEvent.users.find((u) => u.id === userSaveDto.userId);
            if (!existingUser) {
                throw new BadRequestException('UserId is not existing');
            }
            pollUser = existingUser;
        } else {
            pollUser = new PollUserEntity({ event: pollEvent, choices: [] });
        }

        pollUser.username = userSaveDto.username;
        pollUser = await this.pollUserRepository.save(pollUser);
        this.saveChoices(pollUser, userSaveDto);
        // Save again for pollUserChoice
        pollUser = await this.pollUserRepository.save(pollUser);
        this.logger.log(`saveUserChoices key=${pollKey} for user=${pollUser.id}`);

        return PollUserSaveDtoConverter.map(pollUser);
    }

    private saveChoices(pollUser: PollUserEntity, userSaveDto: PollUserSaveDto) {
        const existingChoicesMap = new Map(pollUser.choices.map((c) => [c.pollDateId, c]));
        for (const pollChoice of userSaveDto.choices) {
            const existingPollChoice = existingChoicesMap.get(pollChoice.pollDateId);

            if (existingPollChoice) {
                existingPollChoice.choice = pollChoice.choice;
            } else {
                const newPollChoice = new PollUserChoiceEntity({
                    pollDateId: pollChoice.pollDateId,
                    pollUserId: pollUser.id,
                    choice: pollChoice.choice,
                });
                pollUser.choices.push(newPollChoice);
                this.logger.debug(`New PollUserChoice : ${JSON.stringify(newPollChoice)}`);
            }
        }
    }
}
