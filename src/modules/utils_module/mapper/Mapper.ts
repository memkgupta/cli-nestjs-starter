export interface DTOMapper<E,D>{
  map(entity:E):D;
}