import { useState, useRef, useEffect } from "react";
import { Send, Heart, MessageCircle, Sparkles, Lightbulb } from "lucide-react";

interface Message {
  id: string;
  text: string;
  sender: "user" | "bot";
  timestamp: Date;
  suggestions?: string[];
}

export function WellnessChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Hi! I'm your Roomie Wellness Assistant. 💜 I'm here to help with roommate conflicts, stress management, and maintaining healthy living relationships. How are you feeling today?",
      sender: "bot",
      timestamp: new Date(),
      suggestions: [
        "I'm stressed about a roommate situation",
        "Need tips for conflict resolution",
        "How to set boundaries?",
        "Feeling overwhelmed with responsibilities",
      ],
    },
  ]);

  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const getBotResponse = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase();

    if (lowerMessage.includes("stress") || lowerMessage.includes("overwhelm")) {
      return "I hear you - shared living can definitely be stressful at times. Remember, it's okay to take breaks and prioritize self-care. Here are some tips:\n\n✨ Take 5 minutes for deep breathing\n✨ Communicate your needs clearly but kindly\n✨ Use the 'Soft Reminder' feature to avoid confrontation\n✨ Schedule 'me time' on the shared calendar\n\nWould you like specific advice on managing a particular situation?";
    } else if (lowerMessage.includes("conflict") || lowerMessage.includes("argument") || lowerMessage.includes("fight")) {
      return "Conflicts happen, and that's normal! Here's a drama-free approach:\n\n1️⃣ Use 'I feel' statements instead of 'You always'\n2️⃣ Pick a neutral time to talk (not during the conflict)\n3️⃣ Focus on the specific behavior, not the person\n4️⃣ Suggest solutions together\n5️⃣ Use Roomie's features to prevent future issues\n\nRemember: Most conflicts come from miscommunication, not bad intentions. 💙";
    } else if (lowerMessage.includes("boundary") || lowerMessage.includes("boundaries")) {
      return "Setting boundaries is healthy and essential! Here's how:\n\n🎯 Be clear and specific (not vague)\n🎯 Communicate early before resentment builds\n🎯 Use the Calendar feature to mark your quiet time\n🎯 It's okay to say 'no' politely\n🎯 Respect works both ways\n\nExample: 'I need quiet time after 10 PM on weeknights for sleep. Can we agree on this?' Would you like help phrasing a specific boundary?";
    } else if (lowerMessage.includes("chore") || lowerMessage.includes("cleaning") || lowerMessage.includes("mess")) {
      return "Chore disputes are super common! Good news - Roomie can help:\n\n✅ Use the auto-rotating chore system\n✅ Mark tasks complete transparently\n✅ No one can say 'I thought it was your turn!'\n✅ Try the 'chore streak' for motivation\n\nTip: If someone consistently misses chores, address it calmly: 'I noticed the trash hasn't been taken out on your days. Is everything okay? Can we problem-solve together?'";
    } else if (lowerMessage.includes("bill") || lowerMessage.includes("money") || lowerMessage.includes("pay")) {
      return "Money can be awkward, but transparency helps! Here's what to do:\n\n💰 Always use the Expense Tracker\n💰 Upload receipts for transparency\n💰 Set due date reminders\n💰 Address late payments within 3 days\n💰 Be direct but kind: 'Hey, just a reminder the electricity bill is due tomorrow!'\n\nMoney issues resolved early = friendships preserved! 🤝";
    } else if (lowerMessage.includes("thank") || lowerMessage.includes("thanks")) {
      return "You're so welcome! Remember, you're doing great. Living with others takes effort, and seeking help shows maturity. I'm always here if you need support! 💜";
    } else {
      return "Thanks for sharing! Here are some general tips for harmonious shared living:\n\n🌟 Communicate early and often\n🌟 Use Roomie's features to stay organized\n🌟 Give people the benefit of the doubt\n🌟 Take care of your own mental health first\n🌟 Celebrate small wins (like that 7-day chore streak!)\n\nIs there something specific you'd like to talk about?";
    }
  };

  const handleSend = (text: string = inputText) => {
    if (text.trim() === "") return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: text,
      sender: "user",
      timestamp: new Date(),
    };

    setMessages([...messages, userMessage]);
    setInputText("");
    setIsTyping(true);

    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        text: getBotResponse(text),
        sender: "bot",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botResponse]);
      setIsTyping(false);
    }, 1500);
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSend(suggestion);
  };

  return (
    <div className="flex flex-col h-[calc(100vh-140px)]">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 to-pink-500 text-white p-4">
        <div className="flex items-center gap-3">
          <div className="bg-white bg-opacity-20 p-2 rounded-full">
            <Heart className="w-6 h-6" />
          </div>
          <div>
            <h2 className="font-bold">Wellness Assistant</h2>
            <p className="text-sm text-purple-100">Your judgment-free support space</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50">
        {messages.map((message) => (
          <div key={message.id}>
            <div
              className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 ${
                  message.sender === "user"
                    ? "bg-purple-600 text-white"
                    : "bg-white text-gray-800 border border-gray-200"
                }`}
              >
                {message.sender === "bot" && (
                  <div className="flex items-center gap-2 mb-2">
                    <Sparkles className="w-4 h-4 text-purple-600" />
                    <span className="text-xs font-medium text-purple-600">Wellness Bot</span>
                  </div>
                )}
                <p className="text-sm whitespace-pre-line">{message.text}</p>
                <p
                  className={`text-xs mt-1 ${
                    message.sender === "user" ? "text-purple-200" : "text-gray-400"
                  }`}
                >
                  {message.timestamp.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              </div>
            </div>

            {/* Suggestions */}
            {message.suggestions && (
              <div className="flex flex-wrap gap-2 mt-3 ml-2">
                {message.suggestions.map((suggestion, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="bg-purple-50 text-purple-700 text-sm px-3 py-2 rounded-full hover:bg-purple-100 transition-colors border border-purple-200"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex justify-start">
            <div className="bg-white text-gray-800 border border-gray-200 rounded-2xl px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="flex gap-1">
                  <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce" />
                  <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce delay-100" />
                  <div className="w-2 h-2 bg-purple-600 rounded-full animate-bounce delay-200" />
                </div>
                <span className="text-sm text-gray-500">Typing...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Tips Banner */}
      <div className="bg-blue-50 border-t border-blue-200 p-3">
        <div className="flex items-start gap-2">
          <Lightbulb className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
          <p className="text-xs text-blue-800">
            <strong>Reminder:</strong> This is for general wellness support. For serious mental
            health concerns, please reach out to a professional counselor.
          </p>
        </div>
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-200 p-4">
        <div className="flex gap-2">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && handleSend()}
            placeholder="Type your message..."
            className="flex-1 px-4 py-3 border border-gray-300 rounded-full focus:ring-2 focus:ring-purple-500 focus:border-transparent"
          />
          <button
            onClick={() => handleSend()}
            disabled={inputText.trim() === ""}
            className="bg-purple-600 text-white p-3 rounded-full hover:bg-purple-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <Send className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}
