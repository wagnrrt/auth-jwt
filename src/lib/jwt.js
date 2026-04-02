import * as jose from 'jose'

const accessSecret = new TextEncoder().encode(process.env.JWT_ACCESS_SECRET)
const refreshSecret = new TextEncoder().encode(process.env.JWT_REFRESH_SECRET)

export async function generateTokens(user) {
  const accessToken = await new jose.SignJWT({ userId: user.id })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setIssuer('auth-api')
    .setExpirationTime('15m')
    .sign(accessSecret)

  const refreshToken = await new jose.SignJWT({ userId: user.id })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setIssuer('auth-api')
    .setExpirationTime('3d')
    .sign(refreshSecret)

  return { accessToken, refreshToken }
}
