import { Body, Controller, Get, Post, Req, UseGuards } from '@nestjs/common';
import type { Request } from 'express';
import { JwtAuthGuard } from '../auth/jwt-auth.guard.js';
import { CreateSpaceBookingDto } from './dto/create-space-booking.dto.js';
import { SpacesService } from './spaces.service.js';

type AuthenticatedRequest = Request & { user: { userId: string } };

@Controller('spaces')
export class SpacesController {
  constructor(private readonly spacesService: SpacesService) {}

  @Get()
  findAll() {
    return this.spacesService.findAll();
  }

  @Post('bookings')
  @UseGuards(JwtAuthGuard)
  createBooking(
    @Req() request: AuthenticatedRequest,
    @Body() dto: CreateSpaceBookingDto,
  ) {
    return this.spacesService.createBooking(request.user.userId, dto);
  }
}
