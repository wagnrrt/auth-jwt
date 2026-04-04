import { createUserSchema } from "../../schemas/users.schema.js"
import { createUser, getMe } from "./users.service.js"

export const me = async (request, reply) => {
  const data = await getMe(request.server.db, request.user.sub)
  return reply.code(200).send({ data })
}

export const create = async (request, reply) => {
  const result = createUserSchema.safeParse(request.body)
  if (!result.success) return reply.code(400).send({
    error: 'validation error',
    // details: result.error.issues
  })

  const { name, email, password } = result.data
  await createUser(request.server.db, name, email, password)

  return reply.code(201).send({ message: 'user created' })
}
