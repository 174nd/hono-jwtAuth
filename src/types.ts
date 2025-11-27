import { type JWTPayload } from "hono/utils/jwt/types";

export type TokenType = "access" | "refresh";

export type JwtPayload = JWTPayload & {
  sub: string;
  role: string;
  exp: number;
  type?: string;
};
