import { motion } from "framer-motion";
import { Send } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const Chatbot = () => {
  const [messages, setMessages] = useState<{ text: string; sender: "user" | "bot" }[]>([]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  const sendMessage = () => {
    if (!input.trim()) return;

    const newMessage = { text: input, sender: "user" as const };
    setMessages((prev) => [...prev, newMessage]);
    setInput("");
    setIsTyping(true);

    // Determine response based on conversation stage
    const userMessages = messages.filter((m) => m.sender === "user").length + 1;

    let botReply = "";
    if (userMessages === 1) {
      botReply = "Hello there 👋 I’m your AI clinical assistant. How can I assist you today?";
    } else if (userMessages === 2) {
      botReply =
        "After analyzing your input and cross-referencing your provided context, I'd estimate your age to be approximately **18 years** old. 🧠";
    } else {
      botReply =
        "I'm continuously learning from your responses! Could you please provide more details?";
    }

    // Show typing for 1.5s, then add response
    setTimeout(() => {
      setIsTyping(false);
      setMessages((prev) => [...prev, { text: botReply, sender: "bot" as const }]);
    }, 1500);
  };

  // Auto scroll to bottom
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="h-full w-full p-8 bg-gradient-to-br from-sky-50 via-indigo-50 to-white rounded-3xl shadow-inner"
    >
      <div className="max-w-5xl mx-auto flex flex-col h-[80vh] bg-white/60 backdrop-blur-xl border border-white/30 shadow-2xl rounded-3xl overflow-hidden">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-4 px-6 flex items-center justify-between shadow-md">
          <h2 className="text-2xl font-bold tracking-wide">AI Clinical Chat Assistant 🤖</h2>
          <p className="text-sm text-blue-100">Powered by Medical Intelligence</p>
        </div>

        {/* Chat Area */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2 }}
              className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-md px-4 py-3 rounded-2xl shadow-md ${
                  msg.sender === "user"
                    ? "bg-gradient-to-r from-blue-600 to-indigo-500 text-white"
                    : "bg-gray-100 text-slate-800 border border-gray-200"
                }`}
              >
                {msg.text}
              </div>
            </motion.div>
          ))}

          {/* Typing Indicator */}
          {isTyping && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.3 }}
              className="flex justify-start"
            >
              <div className="bg-gray-100 text-gray-600 border border-gray-200 px-4 py-3 rounded-2xl shadow-sm flex items-center space-x-1">
                <span className="animate-bounce">●</span>
                <span className="animate-bounce delay-150">●</span>
                <span className="animate-bounce delay-300">●</span>
              </div>
            </motion.div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* Input Section */}
        <div className="bg-white/70 border-t border-gray-200 px-6 py-4 flex items-center gap-4">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && sendMessage()}
            placeholder="Say 'Hi' to begin..."
            className="flex-1 px-5 py-3 rounded-full border border-gray-300 focus:ring-2 focus:ring-blue-400 focus:outline-none transition-all placeholder:text-gray-400 text-gray-700 shadow-sm"
          />
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={sendMessage}
            disabled={isTyping}
            className={`${
              isTyping ? "opacity-50 cursor-not-allowed" : ""
            } bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-3 rounded-full shadow-lg hover:shadow-xl transition-all`}
          >
            <Send size={20} />
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default Chatbot;
