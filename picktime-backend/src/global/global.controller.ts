import { Controller, Get } from '@nestjs/common';
import { GlobalStatusDto } from './dto/global-status.dto';
import { GlobalService } from './global.service';
import { ParameterDto } from './dto/parameter.dto';

@Controller('api/global')
export class GlobalController {
    constructor(private readonly globalService: GlobalService) {}

    @Get('status')
    getStatus(): Promise<GlobalStatusDto> {
        return this.globalService.getStatus();
    }

    @Get('parameters')
    getClientParameters(): Promise<ParameterDto[]> {
        return this.globalService.getParametersForClient();
    }
}
