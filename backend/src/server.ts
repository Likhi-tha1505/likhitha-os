import { createApp } from "./app.js";
import { env } from "./config/env.js";

const app = createApp();

export default app;

app.listen(env.PORT, () => {
  console.log(`LIKHITHA.OS API listening on http://localhost:${env.PORT}`);
});
