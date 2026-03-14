import { useState } from "react";
import { Send, Image as ImageIcon, Smile, Plus } from "lucide-react";
import { Chat } from "../../types/chat";
import { useChatStore } from "../../store/useChatStore";

interface Props {
  chat: Chat;
}

export default function ChatInput({ chat }: Props) {
  const { sendMessage } = useChatStore();
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (!message.trim()) return;

    sendMessage(chat.id, {
      id: Date.now(),
      senderId: "me",
      text: message,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
      type: "text",
    });

    setMessage("");
  };

  return (
    <div className="p-4 border-t border-white/10 bg-primary/30">
      <div className="flex items-center gap-2">
        <button className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-text-muted hover:text-accent transition-colors shrink-0">
          <Plus className="w-5 h-5" />
        </button>
        <button className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-text-muted hover:text-accent transition-colors shrink-0">
          <ImageIcon className="w-5 h-5" />
        </button>

        <div className="flex-1 relative">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type a message..."
            className="w-full pl-4 pr-12 py-3 rounded-full bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-accent/50 transition-colors"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full hover:bg-white/10 flex items-center justify-center text-text-muted hover:text-accent transition-colors">
            <Smile className="w-4 h-4" />
          </button>
        </div>

        <button
          onClick={handleSend}
          className="w-12 h-12 rounded-full bg-accent hover:bg-accent-hover flex items-center justify-center text-primary transition-colors shrink-0"
        >
          <Send className="w-5 h-5 ml-1" />
        </button>
      </div>
    </div>
  );
}