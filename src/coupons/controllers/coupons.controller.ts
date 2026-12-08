import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { Roles } from '../../users/decorators/roles.decorator';
import { JwtAuthGuard } from '../../users/guards/jwt-auth.guard';
import { RolesGuard } from '../../users/guards/roles.guard';
import { UserRole } from '../../users/schemas/user.schema';
import { CreateCouponDto } from '../dto/create-coupon.dto';
import { UpdateCouponDto } from '../dto/update-coupon.dto';
import { CouponsService } from '../services/coupons.service';

@Controller('coupons')
@UseGuards(JwtAuthGuard, RolesGuard)
export class CouponsController {
  constructor(private readonly couponsService: CouponsService) {}

  @Post()
  @Roles(UserRole.ADMIN)
  async create(
    @Body() createCouponDto: CreateCouponDto,
    @CurrentUser('userId') userId: string,
  ) {
    return this.couponsService.create(userId, createCouponDto);
  }

  @Get()
  async findAllActive() {
    return this.couponsService.findAllActive();
  }

  @Get('validate/:code')
  async validateByCode(@Param('code') code: string) {
    return this.couponsService.validateByCode(code);
  }

  @Patch(':id')
  @Roles(UserRole.ADMIN)
  async update(
    @Param('id') id: string,
    @Body() updateCouponDto: UpdateCouponDto,
  ) {
    return this.couponsService.update(id, updateCouponDto);
  }

  @Delete(':id')
  @Roles(UserRole.ADMIN)
  async delete(@Param('id') id: string) {
    return this.couponsService.delete(id);
  }
}