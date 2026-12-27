import { Transform } from 'class-transformer';
import { IsDateString, IsEnum, IsOptional } from 'class-validator';
import {
  ApplicationEventStatus,
  ApplicationEventType,
} from '../../../generated/prisma/enums.js';

const toEnumArray = ({ value }: { value: unknown }) => {
  if (value === undefined || value === null || value === '') {
    return undefined;
  }

  const values = Array.isArray(value) ? value : String(value).split(',');

  return values.map((item) => String(item).trim()).filter(Boolean);
};

export class CalendarEventsQueryDto {
  @IsDateString()
  from: string;

  @IsDateString()
  to: string;

  @IsOptional()
  @Transform(toEnumArray)
  @IsEnum(ApplicationEventType, { each: true })
  type?: ApplicationEventType[];

  @IsOptional()
  @Transform(toEnumArray)
  @IsEnum(ApplicationEventStatus, { each: true })
  status?: ApplicationEventStatus[];
}
