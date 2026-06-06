import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
} from 'typeorm';

@Entity('conversations')
export class Conversation {
    @PrimaryGeneratedColumn()
    id_conversation!: number;

    @Column()
    user_id!: number;

    @Column()
    agent_id!: number;

    @Column('text')
    user_message!: string;

    @Column('text')
    ai_response!: string;

    @Column({ nullable: true })
    model_used!: string;

    @Column({ nullable: true })
    audio_url!: string;

    @CreateDateColumn()
    created_at!: Date;
}