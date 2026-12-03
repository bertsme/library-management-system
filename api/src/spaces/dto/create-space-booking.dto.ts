import { IsDateString, IsUUID } from 'class-validator';

export class CreateSpaceBookingDto {
  @IsUUID()
  spaceId!: string;

  @IsDateString()
  startAt!: string;

  @IsDateString()
  endAt!: string;
}
