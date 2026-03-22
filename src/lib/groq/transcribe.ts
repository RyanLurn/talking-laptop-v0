import { groq } from "@/lib/groq";
import { env } from "@/lib/env";

export async function transcribe(audioFile: File) {
  const response = await groq.audio.transcriptions.create({
    model: env.VITE_GROQ_STT_MODEL,
    file: audioFile,
  });
  return response.text;
}
