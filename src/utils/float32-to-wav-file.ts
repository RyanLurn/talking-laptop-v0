export function float32ToWavFile(samples: Float32Array) {
  const sampleRate = 16000;
  const numChannels = 1;
  const bytesPerSample = 2; // 16-bit PCM
  const buffer = new ArrayBuffer(44 + samples.length * bytesPerSample);
  const view = new DataView(buffer);

  // WAV header
  const writeString = (offset: number, str: string) =>
    [...str].forEach((character, index) =>
      view.setUint8(offset + index, character.charCodeAt(0))
    );

  writeString(0, "RIFF");
  view.setUint32(4, 36 + samples.length * bytesPerSample, true);
  writeString(8, "WAVE");
  writeString(12, "fmt ");
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, numChannels, true);
  view.setUint32(24, sampleRate, true);
  view.setUint32(28, sampleRate * numChannels * bytesPerSample, true);
  view.setUint16(32, numChannels * bytesPerSample, true);
  view.setUint16(34, 16, true); // bits per sample
  writeString(36, "data");
  view.setUint32(40, samples.length * bytesPerSample, true);

  // Convert Float32 → Int16 PCM
  let offset = 44;
  for (let i = 0; i < samples.length; i++) {
    // @ts-expect-error - samples[i] is number | undefined, but we know it's a number
    const s = Math.max(-1, Math.min(1, samples[i]));
    view.setInt16(offset, s < 0 ? s * 0x8000 : s * 0x7fff, true);
    offset += 2;
  }

  return new File([buffer], "audio.wav", { type: "audio/wav" });
}
