import { AuthResponse } from "../dtos/AuthResponse";
import { LoginRequest } from "../dtos/LoginRequest";
import { SignUpRequest } from "../dtos/SignupRequest";

export interface AuthStrategy{
     login(loginRequest:LoginRequest):Promise<AuthResponse>
    signup?(signUpRequest:SignUpRequest):Promise<AuthResponse>
}