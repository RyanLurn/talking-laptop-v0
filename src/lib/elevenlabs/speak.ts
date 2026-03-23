import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";

import { env } from "@/lib/env";

export async function speak(text: string) {
  const client = new ElevenLabsClient({
    apiKey: env.VITE_ELEVENLABS_API_KEY,
  });

  const speech = await client.textToSpeech.convert("MEJe6hPrI48Kt2lFuVe3", {
    text,
  });

  return speech;
}
