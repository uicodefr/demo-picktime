import { Controller } from '@nestjs/common';
import { PollService } from './poll.service';

@Controller('polls')
export class PollController {
    constructor(private readonly pollService: PollService) {}
}
