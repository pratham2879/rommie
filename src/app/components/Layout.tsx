import { useState, useRef, useEffect } from "react";
import { Outlet, Link, useLocation } from "react-router";
import {
  Home,
  DollarSign,
  CheckSquare,
  CalendarDays,
  Users,
  MessageSquare,
  MessageCircle,
  User,
  ArrowLeft,
  X,
  Send,
} from "lucide-react";
import { useRoommates } from "../context/RoommateContext";

interface MiniMessage {
  sender: "user" | "bot";
  text: string;
}

const BOT_RESPONSES: [string, string][] = [
  ["stress|overwhelm", "I hear you — shared living can be tough. Try some deep breathing, communicate your needs kindly, and remember self-care comes first. 💜"],
  ["conflict|argument|fight", "Conflicts are normal! Use 'I feel' statements, pick a calm time to talk, and focus on specific behaviors. You've got this. 💙"],
  ["boundary|boundaries", "Setting boundaries is healthy! Be clear and specific, communicate early, and know it's okay to say no politely. 🎯"],
  ["chore|clean|mess", "Chore disputes are common. The auto-rotating system in Roomie helps keep things fair and transparent for everyone! ✅"],
  ["bill|money|pay", "Money issues are best handled early and transparently. Use the Expense Tracker and address late payments within a few days. 💰"],
];

function getBotReply(text: string): string {
  const lower = text.toLowerCase();
  for (const [keywords, reply] of BOT_RESPONSES) {
    if (keywords.split("|").some((k) => lower.includes(k))) return reply;
  }
  return "Thanks for sharing! Communicate openly, use Roomie's features to stay organised, and always give your roommates the benefit of the doubt. 🌟";
}

export function Layout() {
  const location = useLocation();
  const { guestNotifications } = useRoommates();

  const [showWellness, setShowWellness] = useState(false);
  const [miniMessages, setMiniMessages] = useState<MiniMessage[]>([
    { sender: "bot", text: "Hi! 💜 I'm your Wellness Assistant. What's on your mind?" },
  ]);
  const [miniInput, setMiniInput] = useState("");
  const [miniTyping, setMiniTyping] = useState(false);
  const miniBottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    miniBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [miniMessages, miniTyping]);

  const handleMiniSend = () => {
    const text = miniInput.trim();
    if (!text) return;
    setMiniMessages((prev) => [...prev, { sender: "user", text }]);
    setMiniInput("");
    setMiniTyping(true);
    setTimeout(() => {
      setMiniTyping(false);
      setMiniMessages((prev) => [...prev, { sender: "bot", text: getBotReply(text) }]);
    }, 900);
  };

  const navItems = [
    { path: "/", label: "Home", icon: Home },
    { path: "/expenses", label: "Bills", icon: DollarSign },
    { path: "/chores", label: "Chores", icon: CheckSquare },
    { path: "/calendar", label: "Events", icon: CalendarDays },
    { path: "/roommate-finder", label: "Find", icon: Users },
    { path: "/group-chat", label: "Chat", icon: MessageSquare },
  ];

  const isHome = location.pathname === "/";
  const isWellnessPage = location.pathname === "/wellness";

  const recentGuestCount = guestNotifications.filter(
    (g) => Date.now() - g.createdAt.getTime() < 86400000
  ).length;

  return (
    <div className="flex flex-col h-screen bg-gray-50 max-w-md mx-auto">
      {/* Header */}
      <header className="bg-purple-600 text-white px-6 py-4 shadow-md">
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-3">
            {!isHome && (
              <Link
                to="/"
                className="p-2 hover:bg-purple-700 rounded-lg transition-colors"
                title="Back to Home"
              >
                <ArrowLeft className="w-5 h-5" />
              </Link>
            )}
            <div>
              <h1 className="text-xl font-bold">Roomie</h1>
              <p className="text-sm text-purple-100">Shared Living Minus the Drama</p>
            </div>
          </div>
          <div className="flex gap-2">
            <Link
              to="/profile"
              className="p-2 hover:bg-purple-700 rounded-lg transition-colors"
              title="Profile"
            >
              <User className="w-6 h-6" />
            </Link>
            {isHome && (
              <Link
                to="/wellness"
                className="p-2 hover:bg-purple-700 rounded-lg transition-colors"
                title="Wellness Chat"
              >
                <MessageCircle className="w-6 h-6" />
              </Link>
            )}
            {!isHome && recentGuestCount > 0 && (
              <Link
                to="/guests"
                className="p-2 hover:bg-purple-700 rounded-lg transition-colors relative"
                title="Guest Notifications"
              >
                <MessageCircle className="w-6 h-6 opacity-0 pointer-events-none" />
              </Link>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-20">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-200 shadow-lg">
        <div className="flex justify-around items-center h-16">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.path === "/"
                ? location.pathname === "/"
                : location.pathname.startsWith(item.path);
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center justify-center flex-1 h-full transition-colors ${
                  isActive ? "text-purple-600" : "text-gray-500 hover:text-purple-500"
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="text-[10px] mt-1">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>

      {/* Floating Wellness Assistant Button */}
      {!isWellnessPage && !showWellness && (
        <button
          onClick={() => setShowWellness(true)}
          className="fixed bottom-20 right-4 z-40 bg-gradient-to-r from-purple-600 to-pink-500 text-white px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 hover:shadow-xl hover:scale-105 transition-all"
          aria-label="Open Wellness Assistant"
        >
          <MessageCircle className="w-4 h-4" />
          <span className="text-sm font-medium">Wellness</span>
        </button>
      )}

      {/* Mini Wellness Chat Modal */}
      {showWellness && (
        <div className="fixed bottom-20 right-4 z-40 w-80 bg-white rounded-2xl shadow-2xl border border-gray-200 flex flex-col overflow-hidden" style={{ height: "400px" }}>
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-600 to-pink-500 px-4 py-3 flex items-center justify-between flex-shrink-0">
            <div className="flex items-center gap-2 text-white">
              <MessageCircle className="w-4 h-4" />
              <span className="font-semibold text-sm">Wellness Assistant</span>
            </div>
            <button
              onClick={() => setShowWellness(false)}
              className="text-white/80 hover:text-white transition-colors"
              aria-label="Close wellness chat"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto px-3 py-3 space-y-3 bg-gray-50">
            {miniMessages.map((msg, i) => (
              <div key={i} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={`max-w-[82%] px-3 py-2 rounded-xl text-sm leading-relaxed ${
                    msg.sender === "user"
                      ? "bg-purple-600 text-white rounded-br-sm"
                      : "bg-white text-gray-800 border border-gray-100 shadow-sm rounded-bl-sm"
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {miniTyping && (
              <div className="flex justify-start">
                <div className="bg-white border border-gray-100 shadow-sm rounded-xl rounded-bl-sm px-3 py-2.5">
                  <div className="flex gap-1 items-center">
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={miniBottomRef} />
          </div>

          {/* Input */}
          <div className="px-3 py-2.5 border-t border-gray-200 bg-white flex gap-2 flex-shrink-0">
            <input
              value={miniInput}
              onChange={(e) => setMiniInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleMiniSend()}
              placeholder="Ask anything..."
              className="flex-1 px-3 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-purple-400 focus:bg-white transition-colors"
            />
            <button
              onClick={handleMiniSend}
              disabled={!miniInput.trim()}
              className="w-9 h-9 bg-purple-600 text-white rounded-full flex items-center justify-center hover:bg-purple-700 disabled:bg-gray-300 transition-colors flex-shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>

          {/* Open Full Chat Link */}
          <Link
            to="/wellness"
            onClick={() => setShowWellness(false)}
            className="text-center text-xs text-purple-600 hover:text-purple-700 py-2 border-t border-gray-100 bg-white font-medium transition-colors flex-shrink-0"
          >
            Open Full Wellness Chat →
          </Link>
        </div>
      )}
    </div>
  );
}
