import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BookingStatus, Prisma } from '../../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBookingDto } from './dto/create-booking.dto.js';

@Injectable()
export class BookingsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateBookingDto) {
    const startAt = new Date(dto.startAt);
    const endAt = new Date(dto.endAt);
    if (endAt <= startAt) {
      throw new BadRequestException('endAt must be later than startAt');
    }

    try {
      return await this.prisma.$transaction(
        async (transaction) => {
          const space = await transaction.space.findUnique({
            where: { id: dto.spaceId },
            select: { id: true },
          });
          if (!space) throw new NotFoundException('Selected space was not found');

          const conflict = await transaction.booking.findFirst({
            where: {
              spaceId: dto.spaceId,
              status: { not: BookingStatus.CANCELLED },
              startAt: { lt: endAt },
              endAt: { gt: startAt },
            },
            select: { id: true },
          });
          if (conflict) {
            throw new ConflictException(
              'That space is already booked for this time',
            );
          }

          return transaction.booking.create({
            data: { userId, spaceId: dto.spaceId, startAt, endAt },
            include: { space: true },
          });
        },
        { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
      );
    } catch (error) {
      if (
        error instanceof ConflictException ||
        error instanceof NotFoundException ||
        error instanceof BadRequestException
      ) {
        throw error;
      }
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2034'
      ) {
        throw new ConflictException(
          'That space was booked at the same time. Please choose another time.',
        );
      }
      throw error;
    }
  }

  findAll() {
    return this.prisma.booking.findMany({
      include: {
        space: true,
        user: { select: { id: true, name: true, email: true } },
      },
      orderBy: { startAt: 'asc' },
    });
  }
}
