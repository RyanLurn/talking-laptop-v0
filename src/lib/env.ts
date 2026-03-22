import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

export const env = createEnv({
  client: {
    VITE_GROQ_API_KEY: z.string().min(1),
  },
  runtimeEnv: import.meta.env,
  clientPrefix: "VITE_",
});
