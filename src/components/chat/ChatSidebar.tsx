import { useState } from "react";
import { Search, Plus, MoreVertical } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useChatStore } from "../../store/useChatStore";
import { cn } from "../../lib/utils";
import { NewChatModal } from "./NewChatModal";
import { CreateGroupModal } from "./CreateGroupModal";

export default function ChatSidebar() {
  const { chats, setActiveChat, activeChatId, setChats } = useChatStore();
  const [search, setSearch] = useState("");
  const [showMenu, setShowMenu] = useState(false);
  const [showNewChat, setShowNewChat] = useState(false);
  const [showCreateGroup, setShowCreateGroup] = useState(false);
  const navigate = useNavigate();

  const filteredChats = chats.filter((chat) =>
    chat.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleDeleteChat = () => {
    if (!activeChatId) return;
    const updatedChats = chats.filter((c) => c.id !== activeChatId);
    setChats(updatedChats);
    if (updatedChats.length > 0) {
      setActiveChat(updatedChats[0].id);
    } else {
      setActiveChat("");
    }
    setShowMenu(false);
  };

  const handleViewProfile = () => {
    setShowMenu(false);
    navigate("/profile");
  };

  return (
    <div className="w-80 border-r border-white/10 flex flex-col bg-primary/30">
      <div className="p-6 border-b border-white/10 flex items-center justify-between">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-text-muted" />
          <input
            type="text"
            placeholder="Search chats..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm text-white focus:outline-none focus:border-accent/50 transition-colors"
          />
        </div>
        <div className="relative ml-2 flex items-center">
          <button
            onClick={() => setShowNewChat(true)}
            className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-text-muted hover:text-white transition-colors"
            title="New Chat"
          >
            <Plus className="w-5 h-5" />
          </button>
          <button
            onClick={() => setShowMenu(!showMenu)}
            className="w-10 h-10 rounded-full hover:bg-white/10 flex items-center justify-center text-text-muted hover:text-white transition-colors"
          >
            <MoreVertical className="w-5 h-5" />
          </button>

          {showMenu && (
            <div className="absolute top-12 right-0 w-48 bg-primary border border-white/10 rounded-xl shadow-xl overflow-hidden z-10">
              <button
                onClick={() => {
                  setShowCreateGroup(true);
                  setShowMenu(false);
                }}
                className="w-full px-4 py-3 text-left text-sm text-white hover:bg-white/5 transition-colors"
              >
                Create group
              </button>
              <button
                onClick={handleViewProfile}
                className="w-full px-4 py-3 text-left text-sm text-white hover:bg-white/5 transition-colors"
              >
                View profile
              </button>
              <button
                onClick={handleDeleteChat}
                className="w-full px-4 py-3 text-left text-sm text-red-500 hover:bg-white/5 transition-colors"
              >
                Delete chat
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {filteredChats.map((chat) => {
          const lastMsg = chat.messages[chat.messages.length - 1];
          const lastMsgText = lastMsg
            ? lastMsg.type === "image"
              ? "Sent an image"
              : lastMsg.text
            : "No messages yet";

          return (
            <button
              key={chat.id}
              onClick={() => setActiveChat(chat.id)}
              className={cn(
                "w-full p-4 flex items-center gap-4 hover:bg-white/5 transition-colors border-l-2",
                activeChatId === chat.id
                  ? "border-accent bg-white/5"
                  : "border-transparent"
              )}
            >
              <div className="relative">
                <img
                  src={chat.avatar}
                  alt={chat.name}
                  className="w-12 h-12 rounded-full object-cover"
                  referrerPolicy="no-referrer"
                />
                {chat.active && (
                  <div className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-500 border-2 border-primary"></div>
                )}
              </div>
              <div className="flex-1 text-left">
                <h4 className="text-sm font-medium text-white">{chat.name}</h4>
                <p className="text-xs text-text-muted truncate">{lastMsgText}</p>
              </div>
            </button>
          );
        })}
      </div>

      {showNewChat && <NewChatModal onClose={() => setShowNewChat(false)} />}
      {showCreateGroup && (
        <CreateGroupModal onClose={() => setShowCreateGroup(false)} />
      )}
    </div>
  );
}