import * as jose from 'jose'

const secrets = {
  access: new TextEncoder().encode(process.env.JWT_ACCESS_SECRET),
  refresh: new TextEncoder().encode(process.env.JWT_REFRESH_SECRET)
}

export async function generateTokens(id) {
  const accessToken = await new jose.SignJWT({ sub: id })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setIssuer('auth-api')
    .setExpirationTime('15m')
    .sign(secrets.access)

  const refreshToken = await new jose.SignJWT({ sub: id })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setIssuer('auth-api')
    .setExpirationTime('3d')
    .sign(secrets.refresh)

  return { accessToken, refreshToken }
}

export async function verifyToken(token, type) {
  const secret = secrets[type]
  if (!secret) throw new Error('invalid token type')
  const { payload } = await jose.jwtVerify(token, secret)
  return payload
}
