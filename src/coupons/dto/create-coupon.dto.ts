import { Type } from 'class-transformer';
import {
  IsDate,
  IsMongoId,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsString,
  Max,
  Min,
  MinLength,
} from 'class-validator';

export class CreateCouponDto {
  @IsString()
  @IsNotEmpty()
  @MinLength(3)
  code: string;

  @Type(() => Number)
  @IsNumber()
  @Min(1)
  @Max(100)
  discountPercentage: number;

  @Type(() => Date)
  @IsDate()
  expiresAt: Date;

  @IsOptional()
  @IsMongoId()
  productId?: string;
}