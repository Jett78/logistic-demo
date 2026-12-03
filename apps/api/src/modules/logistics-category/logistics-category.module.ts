import { Module } from '@nestjs/common';
import { LogisticsCategoryController } from './logistics-category.controller';
import { LogisticsCategoryService } from './logistics-category.service';
import { LogisticsCategoryRepository } from './logistics-category.repository';
import { DbModule } from '../../db/db.module';

@Module({
  imports: [DbModule],
  controllers: [LogisticsCategoryController],
  providers: [LogisticsCategoryService, LogisticsCategoryRepository],
  exports: [LogisticsCategoryService],
})
export class LogisticsCategoryModule {}
