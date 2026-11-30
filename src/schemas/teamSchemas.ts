import { FastifySchema } from 'fastify';

const teamProperties = {
  id: { type: 'number' },
  name: { type: 'string' },
  fullName: { type: 'string' },
  base: { type: 'string' },
  principal: { type: 'string' },
  championshipsWon: { type: 'number' },
} as const;

export const listTeamsSchema: FastifySchema = {
  response: {
    200: {
      type: 'array',
      items: { type: 'object', properties: teamProperties },
    },
  },
};
