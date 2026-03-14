import { Heart } from "lucide-react";
import { Chat } from "../../types/chat";
import { useStore } from "../../store/useStore";
import { cn } from "../../lib/utils";

interface Props {
  chat: Chat;
}

export default function ChatMessages({ chat }: Props) {
  const { saveOutfit, savedOutfits } = useStore();

  return (
    <div className="flex-1 overflow-y-auto p-6 space-y-6 flex flex-col">
      {chat.messages.map((msg) => {
        const isMe = msg.senderId === "me";

        return (
          <div
            key={msg.id}
            className={cn(
              "flex flex-col max-w-[70%]",
              isMe ? "ml-auto items-end" : "mr-auto items-start"
            )}
          >
            {msg.type === "text" && (
              <div
                className={cn(
                  "px-5 py-3 rounded-2xl text-sm",
                  isMe
                    ? "bg-accent text-primary rounded-br-sm"
                    : "glass border-white/10 text-white rounded-bl-sm"
                )}
              >
                {msg.text}
              </div>
            )}

            {msg.type === "image" && (
              <div className="relative group rounded-2xl overflow-hidden border border-white/10 max-w-xs bg-black/20">
                <img
                  src={msg.image}
                  alt="Shared outfit"
                  className="w-full h-auto object-contain"
                  referrerPolicy="no-referrer"
                />
                {!isMe && msg.image && (
                  <button
                    onClick={() =>
                      saveOutfit({
                        image: msg.image!,
                        suggestedBy: chat.name,
                      })
                    }
                    className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white hover:text-red-500 hover:bg-white/10 transition-colors opacity-0 group-hover:opacity-100"
                    title="Save to profile"
                  >
                    <Heart
                      className={cn(
                        "w-4 h-4",
                        savedOutfits.some((o) => o.image === msg.image) &&
                          "fill-red-500 text-red-500"
                      )}
                    />
                  </button>
                )}
              </div>
            )}

            <span className="text-[10px] text-text-muted mt-1 px-1">
              {msg.time}
            </span>
          </div>
        );
      })}
    </div>
  );
}