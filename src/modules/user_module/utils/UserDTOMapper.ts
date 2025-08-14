import { DTOMapper } from "src/modules/utils_module/mapper/Mapper";
import { UserDTO } from "../dtos/UserDTO";
import { User } from "../entities/user.entity";
import { Injectable } from "@nestjs/common";
@Injectable()
export class UserDTOMapper implements DTOMapper<User, UserDTO> {
   
   map(entity: User): UserDTO {
        const dto = new UserDTO();
        dto.id = entity.id;
       dto.name = entity.name;
        dto.isActive = entity.isActive;
        dto.profile = entity.profile;
        dto.phoneNumber = entity.phoneNumber;
        dto.email = entity.email;
        dto.isVerified = entity.isVerified;

        return dto;
    }
}