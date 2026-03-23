export interface Message {
  role: "assistant" | "user";
  content: string;
  createdAt: Date;
  id: string;
}

export const db: {
  messages: Message[];
} = {
  messages: [],
};
