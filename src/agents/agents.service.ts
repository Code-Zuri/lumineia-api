import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

import { Agent } from './agents.entity';
import { CreateAgentDto } from './dto/create-agent.dto';

@Injectable()
export class AgentsService {
  constructor(
    @InjectRepository(Agent)
    private readonly agentRepository: Repository<Agent>,
  ) {}

  create(data: CreateAgentDto) {
    const agent = this.agentRepository.create(data);
    return this.agentRepository.save(agent);
  }

  findAll() {
    return this.agentRepository.find();
  }

  findOne(id_agent: number) {
    return this.agentRepository.findOne({
      where: { id_agent },
    });
  }
}