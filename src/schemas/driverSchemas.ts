import { FastifySchema } from 'fastify';

const driverProperties = {
  id: { type: 'number' },
  name: { type: 'string' },
  nationality: { type: 'string' },
  number: { type: 'number' },
  teamId: { type: 'number' },
  teamName: { type: 'string' },
  podiums: { type: 'number' },
  wins: { type: 'number' },
} as const;

export const listDriversSchema: FastifySchema = {
  querystring: {
    type: 'object',
    properties: {
      team: { type: 'string', description: 'Nome (parcial) ou id numérico da equipe' },
    },
  },
  response: {
    200: {
      type: 'array',
      items: { type: 'object', properties: driverProperties },
    },
  },
};

export const getDriverByIdSchema: FastifySchema = {
  params: {
    type: 'object',
    required: ['id'],
    properties: {
      id: { type: 'string', pattern: '^[0-9]+$' },
    },
  },
  response: {
    200: { type: 'object', properties: driverProperties },
    404: {
      type: 'object',
      properties: { message: { type: 'string' } },
    },
  },
};
