import { InjectRepository } from "@nestjs/typeorm";
import { AuthResponse } from "../dtos/AuthResponse";
import { LoginRequest } from "../dtos/LoginRequest";
import { SignUpRequest } from "../dtos/SignupRequest";
import { AuthStrategy } from "./AuthStrategy";
import { Repository } from "typeorm";
import { Auth } from "../entities/auth.entity";
import { User } from "src/modules/user_module/entities/user.entity";
import { UserService } from "src/modules/user_module/user.service";
import { PasswordEncoder } from "../utils/PasswordEncoder";
import { JwtService } from "../../utils_module/common/JWTService";
import { TokenDTO } from "../dtos/TokenDTO";
import { Token } from "../entities/token.entity";
import { TokenType } from "../enums/token_type.enum";
import { AuthTypeEnum } from "../enums/auth_type.enum";
import { BadRequestException, ConflictException, Injectable, UnauthorizedException } from "@nestjs/common";
@Injectable()
export class EmailAuthStrategy implements AuthStrategy{
    constructor(
        @InjectRepository(Auth)
        private authRepository:Repository<Auth>,
        private userService:UserService,
        private passwordEncoder:PasswordEncoder,
        private jwtService:JwtService,
        @InjectRepository(Token)
        private tokenRepository:Repository<Token>
    ){}
   async login(loginRequest: LoginRequest): Promise<AuthResponse> {

        const auth = await this.authRepository.findOneBy({email:loginRequest.email});
        if(auth == null)
        {
            throw new UnauthorizedException("Bad Credentials");
        }
        const userId = auth.userId;
        const user = await this.userService.getUserById(userId);
        if(!user)
        {
            throw new BadRequestException("Bad request")
        }
        if(!this.passwordEncoder.matches(user?.password,loginRequest.password))
        {
            throw new UnauthorizedException("Bad credentials");
        }
        const accessToken = this.jwtService.generateToken(user.email);
        const today = new Date()
        const refreshToken = this.jwtService.generateTokenWithExpiry(user.email,new Date(today.setDate(today.getDate()+30)));
        const tokens = new TokenDTO();
        tokens.access_token = accessToken;
        tokens.refresh_token = refreshToken;

        const tokenEntity:Token = new Token()
        tokenEntity.auth = auth
        tokenEntity.created = new Date()
        tokenEntity.expires = new Date(today.setDate(today.getDate()+30))
        tokenEntity.token = refreshToken
        tokenEntity.type = TokenType.REFRESH_TOKEN
        await this.tokenRepository.save(tokenEntity);

        const authResponse = new AuthResponse();
        authResponse.email = auth.email
        authResponse.profile = user.profile
        authResponse.id = user.id;
        authResponse.tokens = tokens;
        return authResponse;


    }
    async signup(signUpRequest: SignUpRequest): Promise<AuthResponse> {
       const user = await this.userService.getUserByEmail(signUpRequest.email);
       if(user)
       {
        throw new ConflictException("User already found");
       }
       let newUser = new User()
       newUser.email = signUpRequest.email;
       newUser.name = signUpRequest.name
       newUser.isActive=false;
       newUser.isVerified = true;
       newUser.password =await this.passwordEncoder.encode(signUpRequest.password)
       newUser.phoneNumber=signUpRequest.phoneNumber;
        newUser =   await this.userService.saveUser(newUser);

       const auth = new Auth();
       auth.authType=AuthTypeEnum.EMAIL
       auth.createdAt = new Date()
       auth.email = signUpRequest.email
       auth.userId = newUser.id
    
       await this.authRepository.save(auth);
         const accessToken = this.jwtService.generateToken(newUser.email);
         const today = new Date()
         const refreshToken = this.jwtService.generateTokenWithExpiry(newUser.email,new Date(today.setDate(today.getDate()+30)));
        const tokens = new TokenDTO();
        tokens.access_token = accessToken;
        tokens.refresh_token = refreshToken;

        const tokenEntity:Token = new Token()
        tokenEntity.auth = auth
        tokenEntity.created = new Date()
        tokenEntity.expires = new Date(today.setDate(today.getDate()+30))
        tokenEntity.token = refreshToken
        tokenEntity.type = TokenType.REFRESH_TOKEN
        await this.tokenRepository.save(tokenEntity);
        const authResponse = new AuthResponse();
        authResponse.email = auth.email
        authResponse.id = newUser.id;
        authResponse.tokens = tokens;
        return authResponse;
    }
    
}