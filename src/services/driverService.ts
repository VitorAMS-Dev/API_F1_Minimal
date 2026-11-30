import { DriverRepository } from '../repositories/driverRepository';
import { TeamRepository } from '../repositories/teamRepository';
import { DriverResponse } from '../types/models';

export class DriverNotFoundError extends Error {
  constructor(id: number) {
    super(`Piloto com id ${id} não encontrado`);
    this.name = 'DriverNotFoundError';
  }
}

export class DriverService {
  constructor(
    private readonly driverRepository: DriverRepository,
    private readonly teamRepository: TeamRepository,
  ) {}

  private toResponse(driver: ReturnType<DriverRepository['findAll']>[number]): DriverResponse {
    const team = this.teamRepository.findById(driver.teamId);
    return { ...driver, teamName: team?.name ?? 'Equipe desconhecida' };
  }

  /**
   * @param team - filtro opcional por equipe: aceita id numérico ("1") ou
   * nome parcial (case-insensitive), ex.: "Ferrari" ou "red bull".
   */
  listDrivers(team?: string): DriverResponse[] {
    if (!team || team.trim().length === 0) {
      return this.driverRepository.findAll().map((driver) => this.toResponse(driver));
    }

    const trimmed = team.trim();
    const isNumericId = /^\d+$/.test(trimmed);

    if (isNumericId) {
      return this.driverRepository
        .findByTeamId(Number(trimmed))
        .map((driver) => this.toResponse(driver));
    }

    const matchingTeamIds = this.teamRepository
      .findAll()
      .filter((t) => t.name.toLowerCase().includes(trimmed.toLowerCase()))
      .map((t) => t.id);

    return this.driverRepository
      .findAll()
      .filter((driver) => matchingTeamIds.includes(driver.teamId))
      .map((driver) => this.toResponse(driver));
  }

  getDriverById(id: number): DriverResponse {
    const driver = this.driverRepository.findById(id);
    if (!driver) {
      throw new DriverNotFoundError(id);
    }
    return this.toResponse(driver);
  }
}
