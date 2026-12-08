import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ProductsModule } from '../products/products.module';
import { RolesGuard } from '../users/guards/roles.guard';
import { CouponsController } from './controllers/coupons.controller';
import { CouponsMongooseDao } from './dao/coupons.mongoose.dao';
import { CouponsRepository } from './repositories/coupons.repository';
import { Coupon, CouponSchema } from './schemas/coupon.schema';
import { CouponsService } from './services/coupons.service';

@Module({
  imports: [
    ProductsModule,
    MongooseModule.forFeature([{ name: Coupon.name, schema: CouponSchema }]),
  ],
  controllers: [CouponsController],
  providers: [
    CouponsService,
    RolesGuard,
    {
      provide: 'ICouponsDao',
      useClass: CouponsMongooseDao,
    },
    {
      provide: 'ICouponsRepository',
      useClass: CouponsRepository,
    },
  ],
})
export class CouponsModule {}