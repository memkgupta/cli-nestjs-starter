import { TokenDTO } from "./TokenDTO";

export class AuthResponse{
    tokens:TokenDTO
    id:number
    role:string
    email:string
    profile:string
}