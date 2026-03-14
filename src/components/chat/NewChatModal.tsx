import { useState } from "react";
import { X } from "lucide-react";
import { useChatStore } from "../../store/useChatStore";

interface Props {
  onClose: () => void;
}

export function NewChatModal({ onClose }: Props) {
  const [name, setName] = useState("");
  const { addChat, setActiveChat } = useChatStore();

  const handleCreate = () => {
    if (!name.trim()) return;

    const newChat = {
      id: Date.now(),
      name,
      avatar: `https://picsum.photos/seed/${Date.now()}/100/100`,
      active: true,
      isGroup: false,
      messages: [],
    };

    addChat(newChat);
    setActiveChat(newChat.id);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-md bg-primary border border-white/10 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-medium text-white">New Chat</h2>
          <button
            onClick={onClose}
            className="p-2 text-text-muted hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-text-muted mb-1">
              Friend's Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter name..."
              className="w-full px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-accent/50 transition-colors"
            />
          </div>

          <button
            onClick={handleCreate}
            disabled={!name.trim()}
            className="w-full py-3 rounded-xl bg-accent text-primary font-medium hover:bg-accent-hover transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Start Chat
          </button>
        </div>
      </div>
    </div>
  );
}
