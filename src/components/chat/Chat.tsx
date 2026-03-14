import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useChatStore } from "../../store/useChatStore";
import { MOCK_CHATS } from "../../data/mockChats";

import ChatSidebar from "./ChatSidebar";
import ChatHeader from "./ChatHeader";
import ChatMessages from "./ChatMessages";
import ChatInput from "./ChatInput";

export function Chat() {
  const { chats, setChats, activeChatId, setActiveChat, sendMessage } = useChatStore();
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (chats.length === 0) {
      setChats(MOCK_CHATS);
      setActiveChat(MOCK_CHATS[0].id);
    }
  }, [chats.length, setChats, setActiveChat]);

  const activeChat =
    chats.find((chat) => chat.id === activeChatId) || chats[0];

  useEffect(() => {
    // Check if we came from the TryOn page with a shared image
    if (location.state?.sharedImage && activeChat?.id) {
      if (location.state?.message) {
        sendMessage(activeChat.id, {
          id: Date.now() - 1,
          senderId: "me",
          text: location.state.message,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          type: "text",
        });
      }

      sendMessage(activeChat.id, {
        id: Date.now(),
        senderId: "me",
        image: location.state.sharedImage,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
        type: "image",
      });

      // Clear the state so it doesn't re-add on refresh
      navigate(location.pathname, { replace: true, state: {} });
    }
  }, [
    location.state?.sharedImage,
    location.state?.message,
    activeChat?.id,
    sendMessage,
    navigate,
    location.pathname,
  ]);

  if (!activeChat) return null;

  return (
    <div className="min-h-screen pt-24 pb-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-8">
        <h1 className="text-4xl font-serif text-white mb-2">Social Styling</h1>
        <p className="text-text-muted">Collaborate and share looks with friends.</p>
      </div>

      <div className="glass-card rounded-3xl overflow-hidden border-white/10 h-[calc(100vh-220px)] min-h-[600px] flex">
        <ChatSidebar />

        <div className="flex-1 flex flex-col bg-primary/10">
          <ChatHeader chat={activeChat} />
          <ChatMessages chat={activeChat} />
          <ChatInput chat={activeChat} />
        </div>
      </div>
    </div>
  );
}