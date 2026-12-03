import { PartialType } from '@nestjs/swagger';
import { CreateLogisticsCategoryDto } from './create-logistics-category.dto';

export class UpdateLogisticsCategoryDto extends PartialType(CreateLogisticsCategoryDto) {}
