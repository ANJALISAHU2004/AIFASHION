import { Search, MoreVertical } from "lucide-react";
import { Chat } from "../../types/chat";

interface Props {
  chat: Chat;
}

export default function ChatHeader({ chat }: Props) {
  return (
    <div className="h-20 border-b border-white/10 flex items-center justify-between px-6 bg-primary/30">
      <div className="flex items-center gap-4">
        <img
          src={chat.avatar}
          alt={chat.name}
          className="w-10 h-10 rounded-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div>
          <h3 className="text-base font-medium text-white">{chat.name}</h3>
          <p className="text-xs text-text-muted">
            {chat.active ? "Online" : "Offline"}
          </p>
        </div>
      </div>
      <div className="flex items-center gap-4">
        <button className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-text-muted hover:text-white transition-colors">
          <Search className="w-5 h-5" />
        </button>
        <button className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-text-muted hover:text-white transition-colors">
          <MoreVertical className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}