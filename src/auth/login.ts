import type { Context } from "hono";
import { sign } from "hono/jwt";
import { JwtPayload } from "../types";

export default async function loginHandler(c: Context) {
  const { username, password } = await c.req.json();
  if (username !== "admin" || password !== "123456") {
    return c.json({ error: "Invalid credentials" }, 401);
  }

  // Access Token
  const accessToken = await sign(
    {
      sub: username,
      role: "admin",
      exp: Math.floor(Date.now() / 1000) + Number(Bun.env.ACCESS_TOKEN_EXPIRE_MS) / 1000,
    } as JwtPayload,
    Bun.env.JWT_SECRET!
  );

  // Refresh Token
  const refreshToken = await sign(
    {
      sub: username,
      role: "admin",
      type: "refresh",
      exp: Math.floor(Date.now() / 1000) + Number(Bun.env.REFRESH_TOKEN_EXPIRE_MS) / 1000,
    } as JwtPayload,
    Bun.env.REFRESH_SECRET!
  );
  return c.json({ accessToken, refreshToken });
}
