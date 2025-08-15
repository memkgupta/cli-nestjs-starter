
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@Entity({name:"_user"})
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;



  @Column({ default: true })
  isActive: boolean;

  @Column({default:null})
  profile:string;

  @Column({nullable:true})
  phoneNumber?:string;

  @Column({nullable:false})
  email:string;

  @Column({default:false})
  isVerified:boolean;

  @Column({default:null})
  password:string
}
