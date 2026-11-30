import { FastifyPluginAsync } from 'fastify';
import { DriverService, DriverNotFoundError } from '../services/driverService';
import { DriverRepository } from '../repositories/driverRepository';
import { TeamRepository } from '../repositories/teamRepository';
import { listDriversSchema, getDriverByIdSchema } from '../schemas/driverSchemas';

const driverService = new DriverService(new DriverRepository(), new TeamRepository());

interface ListDriversQuery {
  team?: string;
}

interface GetDriverParams {
  id: string;
}

const driverRoutes: FastifyPluginAsync = async (fastify) => {
  fastify.get<{ Querystring: ListDriversQuery }>(
    '/drivers',
    { schema: listDriversSchema },
    async (request, reply) => {
      const { team } = request.query;
      const drivers = driverService.listDrivers(team);
      return reply.status(200).send(drivers);
    },
  );

  fastify.get<{ Params: GetDriverParams }>(
    '/drivers/:id',
    { schema: getDriverByIdSchema },
    async (request, reply) => {
      try {
        const driver = driverService.getDriverById(Number(request.params.id));
        return reply.status(200).send(driver);
      } catch (error) {
        if (error instanceof DriverNotFoundError) {
          return reply.status(404).send({ message: error.message });
        }
        throw error;
      }
    },
  );
};

export default driverRoutes;
