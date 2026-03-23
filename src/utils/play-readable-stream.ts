export async function playReadableStream(stream: ReadableStream) {
  const blob = await new Response(stream).blob();
  const audio = new Audio(URL.createObjectURL(blob));
  await audio.play();
}
