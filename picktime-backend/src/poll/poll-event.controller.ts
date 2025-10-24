import { Controller, Get, Param, Post, HttpCode, Body, Put } from '@nestjs/common';
import { PollEventService } from './poll-event.service';
import { PollEventDto } from './dto/poll-event.dto';
import { EventCheckStatusDto } from './dto/event-check-status.dto';
import { PollEventCreatedDto, PollEventSaveDto } from './dto/poll-event-save.dto';

@Controller('polls')
export class PollEventController {
    constructor(private readonly pollService: PollEventService) {}

    @Get('events/:key')
    getPollEvent(@Param('key') key: string): Promise<PollEventDto> {
        return this.pollService.getPollEvent(key);
    }

    @Get('event-checks/:key/:adminKey')
    getEventCheck(@Param('key') key: string, @Param('adminKey') adminKey: string): Promise<EventCheckStatusDto> {
        return this.pollService.getEventCheck(key, adminKey);
    }

    @Post('events')
    @HttpCode(201)
    createPollEvent(@Body() creationDto: PollEventSaveDto): Promise<PollEventCreatedDto> {
        return this.pollService.createPollEvent(creationDto);
    }

    @Put('events/:key/:adminKey')
    updatePollEvent(
        @Param('key') key: string,
        @Param('adminKey') adminKey: string,
        @Body() modificationDto: PollEventSaveDto,
    ): Promise<PollEventDto> {
        return this.pollService.updatePollEvent(key, adminKey, modificationDto);
    }
}
