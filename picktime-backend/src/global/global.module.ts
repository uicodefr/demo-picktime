import { Module } from '@nestjs/common';
import { GlobalController } from './global.controller';
import { GlobalService } from './global.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ParameterEntity } from './entity/parameter.entity';

@Module({
    imports: [TypeOrmModule.forFeature([ParameterEntity])],
    controllers: [GlobalController],
    providers: [GlobalService],
})
export class GlobalModule {}
