import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { Prisma } from '../../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateSpaceBookingDto } from './dto/create-space-booking.dto.js';

@Injectable()
export class SpacesService {
  constructor(private readonly prisma: PrismaService) {}

  findAll() {
    return this.prisma.space.findMany({ orderBy: { name: 'asc' } });
  }

  async createBooking(userId: string, dto: CreateSpaceBookingDto) {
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

          const conflict = await transaction.spaceBooking.findFirst({
            where: {
              spaceId: dto.spaceId,
              startAt: { lt: endAt },
              endAt: { gt: startAt },
            },
            select: { id: true },
          });
          if (conflict) {
            throw new ConflictException('That space is already booked for this time');
          }

          return transaction.spaceBooking.create({
            data: { userId, spaceId: dto.spaceId, startAt, endAt },
            include: { space: true },
          });
        },
        { isolationLevel: Prisma.TransactionIsolationLevel.Serializable },
      );
    } catch (error) {
      if (error instanceof ConflictException || error instanceof NotFoundException) {
        throw error;
      }
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2034'
      ) {
        throw new ConflictException('That space was booked at the same time. Please choose another time.');
      }
      throw error;
    }
  }
}
