import { drivers } from '../data/drivers';
import { Driver } from '../types/models';

export class DriverRepository {
  findAll(): Driver[] {
    return drivers;
  }

  findByTeamId(teamId: number): Driver[] {
    return drivers.filter((driver) => driver.teamId === teamId);
  }

  findById(id: number): Driver | undefined {
    return drivers.find((driver) => driver.id === id);
  }
}
