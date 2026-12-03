import { IsDateString, IsUUID } from 'class-validator';

export class CreateBookingDto {
  @IsUUID()
  spaceId!: string;

  @IsDateString()
  startAt!: string;

  @IsDateString()
  endAt!: string;
}
