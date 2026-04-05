import { verifyToken } from "../lib/jwt.js"

export async function verifyAccessToken(request, reply) {
  const token = request.cookies?.accessToken
  if (!token) return reply.code(401).send({
    error: 'unauthorized',
    // details: result.error.issues
  })

  try {
    const payload = await verifyToken(token, 'access')
    request.user = payload
  } catch (err) {
    return reply.code(401).send({ error: 'unauthorized' })
  }
}
