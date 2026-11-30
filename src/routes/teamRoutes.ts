import { FastifyPluginAsync } from 'fastify';
import { TeamService } from '../services/teamService';
import { TeamRepository } from '../repositories/teamRepository';
import { listTeamsSchema } from '../schemas/teamSchemas';

const teamService = new TeamService(new TeamRepository());

const teamRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get('/teams', { schema: listTeamsSchema }, async (_request, reply) => {
    const teams = teamService.listTeams();
    return reply.status(200).send(teams);
  });
};

export default teamRoutes;
