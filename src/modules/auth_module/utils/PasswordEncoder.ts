import { Injectable } from "@nestjs/common";
import * as bcrypt from "bcrypt"
@Injectable()
export class PasswordEncoder{
    encode(password:string):Promise<string>{
        return bcrypt.hash(password,12);
    }
    matches(hashed:string,original:string):Promise<Boolean>{
        return bcrypt.compare(original,hashed)
    }
}