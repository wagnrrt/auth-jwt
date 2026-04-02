import 'dotenv/config'
import Fastify from 'fastify'
import { pool } from './plugin/db.js'
import { errorHandler } from './plugin/error-handler.js'
import { usersRoutes } from './modules/users/users.routes.js'
import { authRoutes } from './modules/auth/auth.routes.js'

export const server = Fastify({
  logger: true
})

server.register(errorHandler)
server.decorate('db', pool)
server.register(usersRoutes, authRoutes)

try {
  await server.listen({ port: 3000 })
} catch (err) {
  server.log.error(err)
  process.exit(1)
}
