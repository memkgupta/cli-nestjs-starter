import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  Unique 
} from 'typeorm';
import { AuthTypeEnum } from '../enums/auth_type.enum';

@Entity('auth')
@Unique(['authType', 'providerId'])
@Unique(['authType', 'email'])
export class Auth {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: 'user_id' })
  userId: number; // just the foreign key, no relation

  @Column({
    type: 'enum',
    enum: AuthTypeEnum,
    nullable: false
  })
  authType: AuthTypeEnum;

  @Column({ nullable: true })
  oAuthProvider: string;

  @Column({ name: 'provider_id', nullable: true })
  providerId: string;

  @Column({ name: 'email', nullable: true })
  email: string;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  createdAt: Date;


}
