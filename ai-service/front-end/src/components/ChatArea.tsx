import React, { useEffect, useRef } from "react";
import { MessageSquare } from "lucide-react";
import Message from "./Message";
import { MessageItem } from "./Sidebar";

interface ChatAreaProps {
  messages: MessageItem[];
  isTyping: boolean;
}

const ChatArea: React.FC<ChatAreaProps> = ({ messages, isTyping }) => {
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  return (
    <div className="flex-1 overflow-y-auto p-6">
      {messages.length === 0 ? (
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <div className="inline-block px-8 py-6 rounded-full bg-gradient-to-br from-pink-200 via-purple-200 to-blue-200 mb-6">
              <h1 className="text-2xl font-medium bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                what's on your mind today?
              </h1>
            </div>
          </div>
        </div>
      ) : (
        <>
          {messages.map((msg) => (
            <Message key={msg.id} message={msg} isUser={msg.isUser} />
          ))}
          {isTyping && (
            <div className="flex items-start gap-3 mb-4">
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <MessageSquare size={16} />
                <span>Thought</span>
              </div>
              <div className="flex gap-1">
                <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" />
                <div
                  className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                  style={{ animationDelay: "150ms" }}
                />
                <div
                  className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
                  style={{ animationDelay: "300ms" }}
                />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </>
      )}
    </div>
  );
};

export default ChatArea;
