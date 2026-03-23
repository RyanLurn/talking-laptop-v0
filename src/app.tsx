import { useMicVAD } from "@ricky0123/vad-react";
import { useState } from "react";

import { playReadableStream } from "@/utils/play-readable-stream";
import { float32ToWavFile } from "@/utils/float32-to-wav-file";
import { transcribe } from "@/lib/groq/transcribe";
import { speak } from "@/lib/elevenlabs/speak";
import { type Message, db } from "@/utils/db";
import { respond } from "@/lib/groq/respond";

export function App() {
  const [assistantState, setAssistantState] = useState<
    "listening" | "thinking" | "speaking" | "idle"
  >("idle");
  const { errored } = useMicVAD({
    onSpeechEnd: async (audio: Float32Array) => {
      setAssistantState("thinking");

      const wavFile = float32ToWavFile(audio);
      const transcription = await transcribe(wavFile);
      console.log("The user said:", transcription);

      const newUserMessage: Message = {
        content: transcription,
        role: "user",
      };
      db.messages.push(newUserMessage);

      const assistantResponse = await respond(db.messages);
      console.log("The assistant said:", assistantResponse);

      const newAssistantMessage: Message = {
        content: assistantResponse ?? "",
        role: "assistant",
      };
      db.messages.push(newAssistantMessage);

      if (assistantResponse) {
        setAssistantState("speaking");
        const speechStream = await speak(assistantResponse);
        await playReadableStream(speechStream);
      }

      setAssistantState("idle");
    },
    onSpeechStart: () => {
      setAssistantState("listening");
    },
    onnxWASMBasePath: "/",
    baseAssetPath: "/",
    model: "v5",
  });

  if (errored) {
    return (
      <div className="flex h-screen flex-col items-center justify-center gap-4">
        <h1 className="text-4xl font-bold text-red-500">An error occurred:</h1>
        <p className="text-lg text-red-500">{errored}</p>
      </div>
    );
  }

  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">
        {assistantState === "listening"
          ? "Listening..."
          : assistantState === "thinking"
            ? "Thinking..."
            : assistantState === "speaking"
              ? "Speaking..."
              : "Say something!"}
      </h1>
    </div>
  );
}
