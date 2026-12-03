import { Module } from '@nestjs/common';
import { CoverageAreaController } from './coverage-area.controller';
import { CoverageAreaService } from './coverage-area.service';
import { CoverageAreaRepository } from './coverage-area.repository';
import { DbModule } from '../../db/db.module';

@Module({
  imports: [DbModule],
  controllers: [CoverageAreaController],
  providers: [CoverageAreaService, CoverageAreaRepository],
  exports: [CoverageAreaService],
})
export class CoverageAreaModule {}
