import { Module } from '@nestjs/common';
import { QuoteRequestController } from './quote-request.controller';
import { QuoteRequestService } from './quote-request.service';
import { QuoteRequestRepository } from './quote-request.repository';
import { DbModule } from '../../db/db.module';

@Module({
  imports: [DbModule],
  controllers: [QuoteRequestController],
  providers: [QuoteRequestService, QuoteRequestRepository],
  exports: [QuoteRequestService],
})
export class QuoteRequestModule {}
