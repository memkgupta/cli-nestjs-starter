import { Injectable, Type } from '@nestjs/common';
import { DTOMapper } from './Mapper';

@Injectable()
export class MapperFactory {
  private mappers = new Map<Type<any>, DTOMapper<any, any>>();

  register<Entity, DTO>(entityClass: Type<Entity>, mapper: DTOMapper<Entity, DTO>) {
    this.mappers.set(entityClass, mapper);
  }

  getMapper<Entity, DTO>(entityClass: Type<Entity>): DTOMapper<Entity, DTO> {
    const mapper = this.mappers.get(entityClass);
    if (!mapper) {
      throw new Error(`No mapper registered for entity: ${entityClass.name}`);
    }
    return mapper as DTOMapper<Entity, DTO>;
  }
}
