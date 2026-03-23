import type { Message } from "@/utils/db";

import { groq } from "@/lib/groq";

export async function respond(messages: Message[]) {
  const response = await groq.chat.completions.create({
    model: "moonshotai/kimi-k2-instruct",
    messages,
  });

  // @ts-expect-error - response.choices is guaranteed to have at least one item
  return response.choices[0].message.content;
}
