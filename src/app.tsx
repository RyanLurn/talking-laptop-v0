import { useMicVAD } from "@ricky0123/vad-react";

export function App() {
  const { userSpeaking } = useMicVAD({
    onSpeechStart: () => {
      console.log("Speech started");
    },
    onSpeechEnd: () => {
      console.log("Speech ended");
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
