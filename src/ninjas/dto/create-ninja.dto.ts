import { IsEnum, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export enum WeaponType {
  Stars = 'stars',
  Nunchucks = 'nunchucks',
  Stick = 'stick',
}

export class CreateNinjaDto {

  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @ApiProperty()
  @MinLength(3)
  name: string;
  // eslint-disable-next-line @typescript-eslint/no-unsafe-call
  @ApiProperty()
  @IsEnum(WeaponType, { message: 'Use correct weapon' })
  weapon: WeaponType;

}
