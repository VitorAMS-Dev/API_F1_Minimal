import Fastify, { FastifyInstance } from 'fastify';
import teamRoutes from './routes/teamRoutes';
import driverRoutes from './routes/driverRoutes';

export function buildApp(): FastifyInstance {
  const app = Fastify({ logger: true });

  app.register(teamRoutes);
  app.register(driverRoutes);

  // Handler global de erros — evita vazar stack traces e padroniza o payload
  app.setErrorHandler((error, _request, reply) => {
    app.log.error(error);

    if (error.validation) {
      return reply.status(400).send({
        message: 'Parâmetros de requisição inválidos',
        details: error.validation,
      });
    }

    const statusCode = error.statusCode ?? 500;
    return reply.status(statusCode).send({
      message: statusCode === 500 ? 'Erro interno do servidor' : error.message,
    });
  });

  app.setNotFoundHandler((request, reply) => {
    reply.status(404).send({
      message: `Rota ${request.method} ${request.url} não encontrada`,
    });
  });

  return app;
}
