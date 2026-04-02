import { loginSchema } from "../../schemas/auth.schema.js"
import { loginUser } from "./auth.service.js"

export const login = async (req, res) => {
  const result = loginSchema.safeParse(req.body)
  if (!result.success) return res.status(400).send({
    error: 'validation error',
    details: result.error.issues
  })

  const { email, password } = result.data
  const { accessToken, refreshToken } = await loginUser(req.server.db, email, password)

  return res.code(201).send({ accessToken, refreshToken })
}
