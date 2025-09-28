import { Entity, Column } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';
import { BaseEntity } from '../common/entities/base.entity';

export enum UserRole {
  USER = 'user',
  ADMIN = 'admin',
}

@Entity('users')
export class User extends BaseEntity {
  @ApiProperty({
    example: 'user@example.com',
    description: 'User email address',
  })
  @Column({ unique: true, length: 255 })
  email: string;

  @ApiProperty({
    example: 'hashed_password',
    description: 'User password (hashed)',
  })
  @Column()
  password: string;

  @ApiProperty({
    example: 'John',
    description: 'User first name',
  })
  @Column({ length: 100 })
  first_name: string;

  @ApiProperty({
    example: 'Doe',
    description: 'User last name',
  })
  @Column({ length: 100 })
  last_name: string;

  @ApiProperty({
    enum: UserRole,
    example: UserRole.USER,
    description: 'User role in the system',
  })
  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.USER,
  })
  role: UserRole;

  @ApiProperty({
    example: true,
    description: 'Whether the user account is active',
    default: true,
  })
  @Column('boolean', { default: true })
  is_active: boolean;
}