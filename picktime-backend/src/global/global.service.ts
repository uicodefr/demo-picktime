import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { ParameterEntity } from './entity/parameter.entity';
import { ParameterDto } from './dto/parameter.dto';
import { GlobalStatusDto } from './dto/global-status.dto';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class GlobalService {
    private readonly GENERAL_STATUS_PARAM = 'GENERAL_STATUS';
    private readonly UPDATE = new Date();

    private readonly logger = new Logger(GlobalService.name);

    constructor(
        @InjectRepository(ParameterEntity)
        private readonly parameterRepository: Repository<ParameterEntity>,
        private readonly configService: ConfigService,
    ) {}

    public async getStatus(): Promise<GlobalStatusDto> {
        const currentDate = new Date();
        const parameterStatus = await this.parameterRepository.findOneBy({ name: this.GENERAL_STATUS_PARAM });

        this.logger.log('Global Status asked');
        return {
            status: parameterStatus?.value ?? 'KO',
            upDate: this.UPDATE.toISOString(),
            currentDate: currentDate.toISOString(),
            version: this.configService.get<string>('app.version') ?? '?',
        };
    }

    public getParameterValue(parameterName: string): Promise<string | null> {
        return this.parameterRepository
            .findOneBy({ name: parameterName })
            .then((parameter) => parameter?.value ?? null);
    }

    public getParametersForClient(): Promise<ParameterDto[]> {
        return this.parameterRepository.findBy({ isClientView: true }).then((parameterArray) => {
            return parameterArray.map((parameter) => {
                return { name: parameter.name, value: parameter.value };
            });
        });
    }
}
