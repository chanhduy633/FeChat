import React, { useState } from "react";
import Sidebar, { Chat } from "../../components/Sidebar";
import Header from "../../components/Header";
import ChatArea from "../../components/ChatArea";
import InputArea from "../../components/InputArea";

const ChatPage: React.FC = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [chats, setChats] = useState<Chat[]>([
    { id: 1, title: "Xin chào", messages: [] },
    { id: 2, title: "Java Exception Error", messages: [] },
    { id: 3, title: "How to know when ...", messages: [] },
    { id: 4, title: "Result of 1 + 1 is", messages: [] },
  ]);
  const [selectedChatId, setSelectedChatId] = useState(1);
  const [isTyping, setIsTyping] = useState(false);

  const selectedChat = chats.find((chat) => chat.id === selectedChatId);

  const handleSendMessage = (text: string) => {
    const userMessage = {
      id: Date.now(),
      text,
      isUser: true,
      timestamp: new Date(),
    };

    setChats((prev) =>
      prev.map((chat) =>
        chat.id === selectedChatId
          ? { ...chat, messages: [...chat.messages, userMessage] }
          : chat
      )
    );

    setIsTyping(true);

    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        text: getAIResponse(text),
        isUser: false,
        timestamp: new Date(),
      };

      setChats((prev) =>
        prev.map((chat) =>
          chat.id === selectedChatId
            ? { ...chat, messages: [...chat.messages, aiResponse] }
            : chat
        )
      );
      setIsTyping(false);
    }, 1500);
  };

  const getAIResponse = (userMessage: string) => {
    const responses: Record<string, string> = {
      hello: "Hi, user! How can I help today?",
      hi: "Hi, user! How can I help today?",
      "xin chào": "Xin chào! Tôi có thể giúp gì cho bạn?",
      default:
        "I understand your question. Let me help you with that. Could you provide more details?",
    };

    const lowerMessage = userMessage.toLowerCase();
    for (const key in responses) {
      if (lowerMessage.includes(key)) return responses[key];
    }
    return responses.default;
  };

  const handleNewChat = () => {
    const newChat: Chat = {
      id: Date.now(),
      title: `New Chat ${chats.length + 1}`,
      messages: [],
    };
    setChats((prev) => [newChat, ...prev]);
    setSelectedChatId(newChat.id);
  };

  const handleDeleteChat = (id: number) => {
    setChats((prev) => prev.filter((chat) => chat.id !== id));
    if (selectedChatId === id && chats.length > 1) {
      const nextChat = chats.find((chat) => chat.id !== id);
      if (nextChat) setSelectedChatId(nextChat.id);
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      <Sidebar
        isOpen={isSidebarOpen}
        chats={chats}
        onSelectChat={setSelectedChatId}
        onDeleteChat={handleDeleteChat}
        onNewChat={handleNewChat}
        selectedChatId={selectedChatId}
      />
      <div
        className={`flex flex-col h-full transition-all duration-300 ${
          isSidebarOpen ? "ml-64" : "ml-0"
        }`}
      >
        <Header
          onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)}
          currentChat={selectedChat?.title}
        />
        <ChatArea messages={selectedChat?.messages || []} isTyping={isTyping} />
        <InputArea onSendMessage={handleSendMessage} disabled={isTyping} />
      </div>
    </div>
  );
};

export default ChatPage;
