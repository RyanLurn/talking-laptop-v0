import { groq } from "@/lib/groq";

export async function transcribe(audioBlob: Blob) {
  const response = await groq.audio.transcriptions.create({
    model: "whisper-large-v3-turbo",
    file: audioBlob,
  });
  return response.text;
}
