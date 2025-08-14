import { Expose } from 'class-transformer';
import { IsEmail, IsNotEmpty, IsOptional, IsPhoneNumber, IsString, MinLength } from 'class-validator';

export class SignUpRequest {
  @Expose()
  @IsString()
  @IsNotEmpty({ message: 'Name is required' })
  name: string;

  @Expose()
  @IsString()
  @IsNotEmpty({ message: 'Password is required' })
  @MinLength(6, { message: 'Password must be at least 6 characters long' })
  password: string;

  @Expose()
  @IsEmail({}, { message: 'Invalid email address' })
  @IsNotEmpty({ message: 'Email is required' })
  email: string;

  @Expose()
  @IsOptional()
  @IsString()
  code?: string; // optional
  @IsPhoneNumber("IN",{message:"A valid phone number is required"})
  @IsOptional()
  phoneNumber?:string
}
