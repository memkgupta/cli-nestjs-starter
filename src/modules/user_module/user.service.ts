import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { User } from "./entities/user.entity";
import { QueryBuilder, Repository } from "typeorm";
import { Page } from "src/types/api";
import { SelectQueryBuilder } from "typeorm/browser";
import { UserDTOMapper } from "./utils/UserDTOMapper";
import { UserDTO } from "./dtos/UserDTO";

@Injectable()
export class UserService{
    constructor(
        @InjectRepository(User)
        private userRepository:Repository<User>,
        private readonly userDTOMapper:UserDTOMapper
    ){}

    getUserById(id:number):Promise<User|null>{
        return this.userRepository.findOneBy({id:id})
    }
    saveUser(user:User):Promise<User>{
        return this.userRepository.save(user);
    }
    getUserByEmail(email:string):Promise<User|null>{
        return  this.userRepository.findOneBy({email:email})
    }
   async getAllUsersMatchingFilters(query:SelectQueryBuilder<User>):Promise<{total:number,users:UserDTO[]}>
    {
        const [data,total] = await query.getManyAndCount();
        const users = data.map(user=>this.userDTOMapper.map(user))
        return {total,users};
    }
    async deleteUser(id:number):Promise<Boolean>{
        const deleted = this.userRepository.delete(id);
        return true;
    }
    async updateUser(updates:Partial<User>,id:number):Promise<User>
    {
    const old = await this.getUserById(id);
    if(!old)
    {
        throw new NotFoundException("User not found");
    }
    Object.assign(old,updates);
    return await this.userRepository.save(old);
            
    }
}