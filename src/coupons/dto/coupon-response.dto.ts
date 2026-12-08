export class CouponResponseDto {
  id: string;
  code: string;
  discountPercentage: number;
  expiresAt: Date;
  isActive: boolean;
  createdBy: string;
  productId?: string;
  createdAt: Date;
  updatedAt: Date;
}