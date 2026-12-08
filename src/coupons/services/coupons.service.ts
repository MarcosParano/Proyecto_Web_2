import {
  BadRequestException,
  ConflictException,
  Inject,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Types } from 'mongoose';
import { ProductsService } from '../../products/services/products.service';
import { CouponResponseDto } from '../dto/coupon-response.dto';
import { CreateCouponDto } from '../dto/create-coupon.dto';
import { UpdateCouponDto } from '../dto/update-coupon.dto';
import type { ICouponsRepository } from '../repositories/coupons.repository';
import { Coupon } from '../schemas/coupon.schema';

@Injectable()
export class CouponsService {
  constructor(
    @Inject('ICouponsRepository')
    private readonly couponsRepository: ICouponsRepository,
    private readonly productsService: ProductsService,
  ) {}

  async create(
    userId: string,
    createCouponDto: CreateCouponDto,
  ): Promise<CouponResponseDto> {
    const normalizedCode = createCouponDto.code.toUpperCase().trim();
    const existing = await this.couponsRepository.findByCode(normalizedCode);

    if (existing) {
      throw new ConflictException('Coupon code already exists');
    }

    if (createCouponDto.expiresAt <= new Date()) {
      throw new BadRequestException('Expiration date must be in the future');
    }

    if (createCouponDto.productId) {
      await this.productsService.findActiveEntityOrThrow(
        createCouponDto.productId,
      );
    }

    const coupon = await this.couponsRepository.create({
      code: normalizedCode,
      discountPercentage: createCouponDto.discountPercentage,
      expiresAt: createCouponDto.expiresAt,
      createdBy: new Types.ObjectId(userId),
      productId: createCouponDto.productId
        ? new Types.ObjectId(createCouponDto.productId)
        : undefined,
      isActive: true,
    });

    return this.toCouponResponse(coupon);
  }

  async findAllActive(): Promise<CouponResponseDto[]> {
    const coupons = await this.couponsRepository.findAllActive();
    return coupons.map((coupon) => this.toCouponResponse(coupon));
  }

  async validateByCode(code: string) {
    const coupon = await this.couponsRepository.findByCode(code);

    if (!coupon || !coupon.isActive) {
      throw new NotFoundException('Coupon not found or inactive');
    }

    if (coupon.expiresAt <= new Date()) {
      throw new BadRequestException('Coupon has expired');
    }

    return {
      valid: true,
      coupon: this.toCouponResponse(coupon),
    };
  }

  async update(
    id: string,
    updateCouponDto: UpdateCouponDto,
  ): Promise<CouponResponseDto> {
    const existing = await this.couponsRepository.findById(id);

    if (!existing) {
      throw new NotFoundException('Coupon not found');
    }

    if (updateCouponDto.productId) {
      await this.productsService.findActiveEntityOrThrow(
        updateCouponDto.productId,
      );
    }

    const updateData: Partial<Coupon> = {
      ...(updateCouponDto.discountPercentage !== undefined && {
        discountPercentage: updateCouponDto.discountPercentage,
      }),
      ...(updateCouponDto.expiresAt !== undefined && {
        expiresAt: updateCouponDto.expiresAt,
      }),
      ...(updateCouponDto.isActive !== undefined && {
        isActive: updateCouponDto.isActive,
      }),
      ...(updateCouponDto.productId !== undefined && {
        productId: new Types.ObjectId(updateCouponDto.productId),
      }),
    };

    const updated = await this.couponsRepository.update(id, updateData);

    if (!updated) {
      throw new NotFoundException('Coupon not found');
    }

    return this.toCouponResponse(updated);
  }

  async delete(id: string) {
    const existing = await this.couponsRepository.findById(id);

    if (!existing) {
      throw new NotFoundException('Coupon not found');
    }

    await this.couponsRepository.softDelete(id);

    return {
      message: 'Coupon deleted successfully',
    };
  }

  private toCouponResponse(coupon: Coupon): CouponResponseDto {
    return {
      id: coupon._id.toString(),
      code: coupon.code,
      discountPercentage: coupon.discountPercentage,
      expiresAt: coupon.expiresAt,
      isActive: coupon.isActive,
      createdBy: coupon.createdBy.toString(),
      productId: coupon.productId ? coupon.productId.toString() : undefined,
      createdAt: coupon.createdAt,
      updatedAt: coupon.updatedAt,
    };
  }
}