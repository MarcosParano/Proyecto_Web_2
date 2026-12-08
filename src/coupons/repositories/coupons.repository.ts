import { Inject, Injectable } from '@nestjs/common';
import type { ICouponsDao } from '../dao/coupons.mongoose.dao';
import { Coupon } from '../schemas/coupon.schema';

export interface ICouponsRepository {
  create(couponData: Partial<Coupon>): Promise<Coupon>;
  findAllActive(): Promise<Coupon[]>;
  findById(id: string): Promise<Coupon | null>;
  findByCode(code: string): Promise<Coupon | null>;
  update(id: string, updateData: Partial<Coupon>): Promise<Coupon | null>;
  softDelete(id: string): Promise<Coupon | null>;
}

@Injectable()
export class CouponsRepository implements ICouponsRepository {
  constructor(
    @Inject('ICouponsDao')
    private readonly dao: ICouponsDao,
  ) {}

  async create(couponData: Partial<Coupon>): Promise<Coupon> {
    return this.dao.create(couponData);
  }

  async findAllActive(): Promise<Coupon[]> {
    return this.dao.findAllActive();
  }

  async findById(id: string): Promise<Coupon | null> {
    return this.dao.findById(id);
  }

  async findByCode(code: string): Promise<Coupon | null> {
    return this.dao.findByCode(code);
  }

  async update(
    id: string,
    updateData: Partial<Coupon>,
  ): Promise<Coupon | null> {
    return this.dao.update(id, updateData);
  }

  async softDelete(id: string): Promise<Coupon | null> {
    return this.dao.softDelete(id);
  }
}