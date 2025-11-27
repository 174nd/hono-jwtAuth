import { Hono } from "hono";
import { jwtAuth } from "./middlewares/auth";
import loginHandler from "./auth/login";
import refreshHandler from "./auth/refresh";

const app = new Hono();
app.post("/login", loginHandler);
app.post("/refresh", refreshHandler);
app.get("/profile", jwtAuth, (c) => {
  const user = c.get("jwtPayload");
  return c.json({ message: "Protected data", user });
});
export default app;
