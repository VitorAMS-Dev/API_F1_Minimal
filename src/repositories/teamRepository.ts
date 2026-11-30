import { teams } from '../data/teams';
import { Team } from '../types/models';

export class TeamRepository {
  findAll(): Team[] {
    return teams;
  }

  findById(id: number): Team | undefined {
    return teams.find((team) => team.id === id);
  }
}
