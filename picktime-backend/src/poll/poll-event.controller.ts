import { Controller, Get, Param, Post, HttpCode, Body, Put } from '@nestjs/common';
import { PollEventService } from './poll-event.service';
import { PollEventDto } from './dto/poll-event.dto';
import { EventCheckStatusDto } from './dto/event-check-status.dto';
import { PollEventCreatedDto, PollEventSaveDto } from './dto/poll-event-save.dto';

@Controller('api/polls')
export class PollEventController {
    constructor(private readonly pollEventService: PollEventService) {}

    @Get('events/:key')
    getPollEvent(@Param('key') key: string): Promise<PollEventDto> {
        return this.pollEventService.getPollEvent(key);
    }

    @Get('event-checks/:key/:adminKey')
    getEventCheck(@Param('key') key: string, @Param('adminKey') adminKey: string): Promise<EventCheckStatusDto> {
        return this.pollEventService.getEventCheck(key, adminKey);
    }

    @Post('events')
    @HttpCode(201)
    createPollEvent(@Body() creationDto: PollEventSaveDto): Promise<PollEventCreatedDto> {
        return this.pollEventService.createPollEvent(creationDto);
    }

    @Put('events/:key/:adminKey')
    updatePollEvent(
        @Param('key') key: string,
        @Param('adminKey') adminKey: string,
        @Body() modificationDto: PollEventSaveDto,
    ): Promise<PollEventDto> {
        return this.pollEventService.updatePollEvent(key, adminKey, modificationDto);
    }
}
