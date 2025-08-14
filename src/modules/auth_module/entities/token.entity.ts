import { 
  Entity, 
  PrimaryGeneratedColumn, 
  Column, 
  ManyToOne, 
  JoinColumn 
} from 'typeorm';
import { TokenType } from '../enums/token_type.enum'; // adjust path
import { Auth } from './auth.entity'; // adjust path

@Entity('token')
export class Token {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  token: string;

  @Column({
    type: 'enum',
    enum: TokenType
  })
  type: TokenType;

  @Column({ type: 'timestamp' })
  expires: Date;

  @ManyToOne(() => Auth,{ eager: false })
  @JoinColumn({ name: 'auth_id' }) // creates auth_id FK column
  auth: Auth;

  @Column({ type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
  created: Date;
}
