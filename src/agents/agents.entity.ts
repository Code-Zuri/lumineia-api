import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
} from 'typeorm';

export enum AgentType {
    PERSONAL = 'personal',
    RH = 'rh',
    EDUCACION = 'educacion',
    SALUD = 'salud',
}

@Entity('agents')
export class Agent {
    @PrimaryGeneratedColumn()
    id_agent!: number;

    @Column()
    name!: string;

    @Column()
    description!: string;

    @Column({
        type: 'enum',
        enum: AgentType,
    })
    type!: AgentType;

    @Column({ default: true })
    active!: boolean;

    @CreateDateColumn()
    created_at!: Date;
}