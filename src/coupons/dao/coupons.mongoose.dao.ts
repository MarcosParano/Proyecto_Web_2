import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Coupon } from '../schemas/coupon.schema';

export interface ICouponsDao {
  create(couponData: Partial<Coupon>): Promise<Coupon>;
  findAllActive(): Promise<Coupon[]>;
  findById(id: string): Promise<Coupon | null>;
  findByCode(code: string): Promise<Coupon | null>;
  update(id: string, updateData: Partial<Coupon>): Promise<Coupon | null>;
  softDelete(id: string): Promise<Coupon | null>;
}

@Injectable()
export class CouponsMongooseDao implements ICouponsDao {
  constructor(
    @InjectModel(Coupon.name)
    private readonly couponModel: Model<Coupon>,
  ) {}

  async create(couponData: Partial<Coupon>): Promise<Coupon> {
    const created = new this.couponModel(couponData);
    return created.save();
  }

  async findAllActive(): Promise<Coupon[]> {
    return this.couponModel.find({ isActive: true }).sort({ createdAt: -1 }).exec();
  }

  async findById(id: string): Promise<Coupon | null> {
    return this.couponModel.findById(id).exec();
  }

  async findByCode(code: string): Promise<Coupon | null> {
    return this.couponModel.findOne({ code: code.toUpperCase().trim() }).exec();
  }

  async update(
    id: string,
    updateData: Partial<Coupon>,
  ): Promise<Coupon | null> {
    return this.couponModel
      .findByIdAndUpdate(id, updateData, { new: true })
      .exec();
  }

  async softDelete(id: string): Promise<Coupon | null> {
    return this.couponModel
      .findByIdAndUpdate(id, { isActive: false }, { new: true })
      .exec();
  }
}