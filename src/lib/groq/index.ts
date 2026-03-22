import Groq from "groq-sdk";

import { env } from "@/lib/env";

export const groq = new Groq({
  apiKey: env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true,
});
