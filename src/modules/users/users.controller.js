import { createUser as createUserSchema } from "../../schemas/users.schema.js"
import { createUser as createUserService } from "./users.service.js"

export const getMe = async (req, res) => {
  res.end('me')
}

export const create = async (req, res) => {
  const result = createUserSchema.safeParse(req.body)
  if (!result.success) return res.status(400).send({
    error: 'Validation error',
    details: result.error.issues
  })

  const { name, email, password } = result.data
  await createUserService(req.server.db, name, email, password)

  return res.code(201).send({ message: 'user created' })
}
