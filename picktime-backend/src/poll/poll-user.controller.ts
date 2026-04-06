import { BadRequestException, Body, Controller, HttpCode, Param, Post } from '@nestjs/common';
import { PollUserSaveDto } from 'src/poll/dto/poll-user-save.dto';
import { PollUserService } from 'src/poll/poll-user.service';

@Controller('api/polls')
export class PollUserController {
    constructor(private readonly pollUserService: PollUserService) {}

    @Post('user-choices/:pollKey')
    @HttpCode(201)
    saveNewPollUserChoices(
        @Param('pollKey') pollKey: string,
        @Body() userSaveDto: PollUserSaveDto,
    ): Promise<PollUserSaveDto> {
        return this.pollUserService.saveUserChoices(pollKey, userSaveDto);
    }

    @Post('user-choices/:pollKey/:userId')
    @HttpCode(200)
    savePollUserChoices(
        @Param('pollKey') pollKey: string,
        @Param('userId') userId: number,
        @Body() userSaveDto: PollUserSaveDto,
    ): Promise<PollUserSaveDto> {
        if (userId !== userSaveDto.userId) {
            throw new BadRequestException("UserId doesn't match");
        }
        return this.pollUserService.saveUserChoices(pollKey, userSaveDto);
    }
}
