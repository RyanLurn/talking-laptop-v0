import { ElevenLabsClient } from "@elevenlabs/elevenlabs-js";

import { env } from "@/lib/env";

export async function speak(text: string) {
  const client = new ElevenLabsClient({
    apiKey: env.VITE_ELEVENLABS_API_KEY,
  });

  const speech = await client.textToSpeech.convert("hpp4J3VqNfWAUOO0d1Us", {
    modelId: "eleven_flash_v2_5",
    text,
  });

  return speech;
}
