import { createEnv } from "@t3-oss/env-core";
import { z } from "zod";

export const env = createEnv({
  client: {
    VITE_GROQ_STT_MODEL: z
      .enum(["whisper-large-v3-turbo", "whisper-large-v3"])
      .catch("whisper-large-v3-turbo"),
    VITE_ELEVENLABS_API_KEY: z.string().min(1),
    VITE_GROQ_API_KEY: z.string().min(1),
  },
  runtimeEnv: import.meta.env,
  clientPrefix: "VITE_",
});
