import { loginSchema } from "../../schemas/auth.schema.js"
import { loginUser, refreshSession } from "./auth.service.js"

export const login = async (request, reply) => {
  const result = loginSchema.safeParse(request.body)
  if (!result.success) return reply.code(400).send({
    error: 'validation error',
    // details: result.error.issues
  })

  const { email, password } = result.data
  const { accessToken, refreshToken } = await loginUser(request.server.db, email, password)

  reply.setCookie('accessToken', accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 15 * 60 * 1000,
    sameSite: 'strict'
  })

  reply.setCookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 3 * 24 * 60 * 60 * 1000,
    sameSite: 'strict'
  })

  return reply.code(200).send({
    message: 'login successful'
  })
}

export const refresh = async (request, reply) => {
  const { accessToken, refreshToken } = await refreshSession(request.cookies?.refreshToken)

  reply.setCookie('accessToken', accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 15 * 60 * 1000,
    sameSite: 'strict'
  })

  reply.setCookie('refreshToken', refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    maxAge: 3 * 24 * 60 * 60 * 1000,
    sameSite: 'strict'
  })

  return reply.code(200).send({
    message: 'refresh successful'
  })
}
