import {
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { BorrowStatus } from '../../generated/prisma/client.js';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBorrowRequestDto } from './dto/create-borrow-request.dto.js';
import { UpdateBorrowRequestDto } from './dto/update-borrow-request.dto.js';
import { calculateFine } from './fine-calculator.js';

const FINE_RATE_PER_DAY = 1;

@Injectable()
export class BorrowRequestsService {
  constructor(private readonly prisma: PrismaService) {}

  async create(userId: string, dto: CreateBorrowRequestDto) {
    const bookIds = [...new Set(dto.bookIds)];
    const books = await this.prisma.book.findMany({
      where: { id: { in: bookIds } },
      select: { id: true },
    });
    if (books.length !== bookIds.length) {
      throw new NotFoundException('One or more selected books were not found');
    }

    return this.prisma.$transaction(
      bookIds.map((bookId) =>
        this.prisma.borrowRequest.create({
          data: { userId, bookId },
          include: { book: true },
        }),
      ),
    );
  }

  findAll() {
    return this.prisma.borrowRequest.findMany({
      include: { book: true, user: { select: { id: true, name: true, email: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async update(id: string, dto: UpdateBorrowRequestDto) {
    const request = await this.prisma.borrowRequest.findUnique({ where: { id } });
    if (!request) throw new NotFoundException('Borrow request was not found');

    const dueDate = dto.dueDate ? new Date(dto.dueDate) : request.dueDate;
    const returnedAt = dto.status === BorrowStatus.RETURNED ? new Date() : undefined;
    const fineAmount =
      dto.status === BorrowStatus.RETURNED && dueDate
        ? calculateFine(dueDate, returnedAt!, FINE_RATE_PER_DAY)
        : undefined;

    return this.prisma.borrowRequest.update({
      where: { id },
      data: {
        status: dto.status,
        ...(dto.dueDate ? { dueDate } : {}),
        ...(returnedAt ? { returnedAt } : {}),
        ...(fineAmount !== undefined ? { fineAmount } : {}),
      },
      include: { book: true, user: { select: { id: true, name: true, email: true } } },
    });
  }
}
