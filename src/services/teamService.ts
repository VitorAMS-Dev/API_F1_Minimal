import { TeamRepository } from '../repositories/teamRepository';
import { Team } from '../types/models';

export class TeamService {
  constructor(private readonly repository: TeamRepository) {}

  listTeams(): Team[] {
    return this.repository.findAll();
  }
}
