import { groq } from "@/lib/groq";

export async function transcribe(audioFile: File) {
  const response = await groq.audio.transcriptions.create({
    model: "whisper-large-v3-turbo",
    file: audioFile,
  });
  return response.text;
}
