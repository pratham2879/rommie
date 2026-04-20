import { useState, useRef, useEffect } from "react";
import { Send } from "lucide-react";
import { useRoommates } from "../context/RoommateContext";

interface Message {
  id: string;
  sender: string;
  text: string;
  timestamp: Date;
}

const AVATAR_COLORS: Record<string, string> = {
  You: "bg-purple-500",
  Sarah: "bg-pink-500",
  Mike: "bg-blue-500",
};

function getAvatarColor(name: string): string {
  return AVATAR_COLORS[name] || "bg-indigo-500";
}

function formatTime(date: Date): string {
  const now = new Date();
  const diff = (now.getTime() - date.getTime()) / 1000;
  if (diff < 60) return "Just now";
  if (diff < 3600) return `${Math.floor(diff / 60)}m ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)}h ago`;
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

const SEED_MESSAGES: Message[] = [
  {
    id: "m1",
    sender: "Sarah",
    text: "Hey everyone! Reminder — groceries run is this Sunday 🛒",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
  },
  {
    id: "m2",
    sender: "Mike",
    text: "I'll join! Can we go around 11am?",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 4),
  },
  {
    id: "m3",
    sender: "You",
    text: "Works for me! I'll add to the shared list 📝",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 3),
  },
  {
    id: "m4",
    sender: "Sarah",
    text: "Also heads up — the landlord might stop by Tuesday morning about the heater",
    timestamp: new Date(Date.now() - 1000 * 60 * 90),
  },
  {
    id: "m5",
    sender: "Mike",
    text: "Good to know, thanks 👍",
    timestamp: new Date(Date.now() - 1000 * 60 * 60),
  },
];

export function GroupChat() {
  const { roommateNames } = useRoommates();
  const [messages, setMessages] = useState<Message[]>(SEED_MESSAGES);
  const [input, setInput] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      {
        id: Date.now().toString(),
        sender: "You",
        text: trimmed,
        timestamp: new Date(),
      },
    ]);
    setInput("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="flex flex-col h-full">
      {/* Members Bar */}
      <div className="bg-white border-b border-gray-200 px-4 py-3">
        <p className="text-xs text-gray-500 mb-2">Group members</p>
        <div className="flex gap-3">
          {roommateNames.map((name) => (
            <div key={name} className="flex flex-col items-center gap-1">
              <div
                className={`w-9 h-9 rounded-full ${getAvatarColor(name)} text-white flex items-center justify-center text-sm font-bold`}
              >
                {name[0]}
              </div>
              <span className="text-xs text-gray-600">{name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-gray-50">
        {messages.map((msg) => {
          const isMe = msg.sender === "You";
          return (
            <div
              key={msg.id}
              className={`flex items-end gap-2 ${isMe ? "flex-row-reverse" : "flex-row"}`}
            >
              {/* Avatar */}
              <div
                className={`w-8 h-8 rounded-full ${getAvatarColor(msg.sender)} text-white flex items-center justify-center text-xs font-bold flex-shrink-0`}
              >
                {msg.sender[0]}
              </div>

              {/* Bubble */}
              <div className={`max-w-[70%] ${isMe ? "items-end" : "items-start"} flex flex-col gap-1`}>
                {!isMe && (
                  <span className="text-xs text-gray-500 ml-1">{msg.sender}</span>
                )}
                <div
                  className={`px-4 py-2 rounded-2xl text-sm ${
                    isMe
                      ? "bg-purple-600 text-white rounded-br-sm"
                      : "bg-white text-gray-900 rounded-bl-sm shadow-sm border border-gray-100"
                  }`}
                >
                  {msg.text}
                </div>
                <span className="text-xs text-gray-400 px-1">
                  {formatTime(msg.timestamp)}
                </span>
              </div>
            </div>
          );
        })}
        <div ref={bottomRef} />
      </div>

      {/* Input Bar */}
      <div className="bg-white border-t border-gray-200 px-4 py-3 flex gap-3 items-center">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Message the group..."
          className="flex-1 px-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 focus:bg-white transition-colors"
        />
        <button
          onClick={handleSend}
          disabled={!input.trim()}
          className="w-10 h-10 bg-purple-600 text-white rounded-full flex items-center justify-center hover:bg-purple-700 transition-colors disabled:bg-gray-300 flex-shrink-0"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
