import { IsBoolean, IsEmail, IsNotEmpty, IsOptional, IsPhoneNumber, IsString } from 'class-validator';

export class UserDTO {
  @IsOptional()
  id?: number; // Optional for create, required for update

  @IsString()
  @IsNotEmpty()
  name:string

  @IsBoolean()
  @IsOptional()
  isActive?: boolean = true;

  @IsString()
  @IsOptional()
  profile?: string | null;



  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsBoolean()
  @IsOptional()
  isVerified?: boolean = false;

  @IsPhoneNumber("IN")
  @IsOptional()
  phoneNumber?:string
}
