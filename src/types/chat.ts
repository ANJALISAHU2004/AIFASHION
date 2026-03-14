export type MessageType = "text" | "image";

export interface Message {
  id: number;
  senderId: string | number;
  text?: string;
  image?: string;
  time: string;
  type: MessageType;
}

export interface Chat {
  id: string | number;
  name: string;
  avatar: string;
  active: boolean;
  isGroup: boolean;
  members?: string[];
  messages: Message[];
}