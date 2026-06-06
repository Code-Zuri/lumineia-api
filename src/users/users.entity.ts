import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    UpdateDateColumn,
} from 'typeorm';

export enum UserRole {
    PERSONAL = 'personal',
    EMPRESA = 'empresa',
    ADMIN = 'admin',
    }

    @Entity('users')
    export class User {
    @PrimaryGeneratedColumn()
    id_user!: number;

    @Column()
    name!: string;

    @Column({ unique: true })
    email!: string;

    @Column()
    password!: string;

    @Column({
        type: 'enum',
        enum: UserRole,
        default: UserRole.PERSONAL,
    })
    role!: UserRole;

    @Column({ nullable: true })
    profile_image!: string;

    @Column({ default: true })
    active!: boolean;

    @CreateDateColumn()
    created_at!: Date;

    @UpdateDateColumn()
    updated_at!: Date;
}