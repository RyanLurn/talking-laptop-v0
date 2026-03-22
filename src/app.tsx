import { useMicVAD } from "@ricky0123/vad-react";

import { float32ToWavFile } from "@/utils/float32-to-wav-file";
import { transcribe } from "@/lib/groq/transcribe";

export function App() {
  const { userSpeaking } = useMicVAD({
    onSpeechEnd: async (audio: Float32Array) => {
      const wavFile = float32ToWavFile(audio);
      const transcription = await transcribe(wavFile);
      console.log("The user said:", transcription);
    },
    onSpeechStart: () => {
      console.log("The user started speaking");
    },
    onnxWASMBasePath: "/",
    baseAssetPath: "/",
    model: "v5",
  });

  return (
    <div className="flex h-screen flex-col items-center justify-center gap-4">
      <h1 className="text-4xl font-bold">
        {userSpeaking ? "Listening..." : "Say something!"}
      </h1>
    </div>
  );
}
