export interface Message {
  role: "assistant" | "user";
  content: string;
}

export const db: {
  messages: Message[];
} = {
  messages: [],
};
