import {
  Controller,
  Delete,
  Get,
  Param,
  Post,
  UseGuards,
} from '@nestjs/common';
import { CurrentUser } from '../../common/decorators/current-user.decorator';
import { JwtAuthGuard } from '../../users/guards/jwt-auth.guard';
import { FavoritesService } from '../services/favorites.service';

@Controller('favorites')
@UseGuards(JwtAuthGuard)
export class FavoritesController {
  constructor(private readonly favoritesService: FavoritesService) {}

  @Post(':productId')
  async create(
    @Param('productId') productId: string,
    @CurrentUser('userId') userId: string,
  ) {
    return this.favoritesService.create(userId, productId);
  }

  @Delete(':productId')
  async remove(
    @Param('productId') productId: string,
    @CurrentUser('userId') userId: string,
  ) {
    return this.favoritesService.remove(userId, productId);
  }

  @Get('me')
  async findMine(@CurrentUser('userId') userId: string) {
    return this.favoritesService.findMine(userId);
  }
}