import React, { useState, useRef, useEffect } from "react";
import AskAi from "./Ask/AskAi.js";
import "./App.css";

export default function App() {
  const [chats, setChats] = useState(() => {
    return JSON.parse(localStorage.getItem("chats")) || [];
  });
  const [activeChatId, setActiveChatId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [darkMode, setDarkMode] = useState(
    localStorage.getItem("theme") === "dark"
  );

  const inputRef = useRef(null);
  const messagesEndRef = useRef(null);


  useEffect(() => {
    localStorage.setItem("chats", JSON.stringify(chats));
  }, [chats]);

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "";
    localStorage.setItem("theme", darkMode ? "dark" : "light");
  }, [darkMode]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

 

  async function handleSubmit(e) {
    e.preventDefault();
    const userMessage = inputRef.current.value.trim();
    if (!userMessage) return;

    const newMessages = [...messages, { text: userMessage, isUser: true }];
    setMessages(newMessages);
    inputRef.current.value = "";
    setIsLoading(true);

    try {
      const response = await AskAi(userMessage);
      const updatedMessages = [
        ...newMessages,
        { text: response, isUser: false },
      ];
      setMessages(updatedMessages);

      if (activeChatId === null) {
        const newChat = {
          id: Date.now(),
          title: userMessage.slice(0, 30),
          messages: updatedMessages,
        };
        setChats((prev) => [newChat, ...prev]);
        setActiveChatId(newChat.id);
      } else {
        setChats((prev) =>
          prev.map((chat) =>
            chat.id === activeChatId
              ? { ...chat, messages: updatedMessages }
              : chat
          )
        );
      }
    } catch {
      setMessages((prev) => [
        ...prev,
        { text: "Something went wrong.", isUser: false, isError: true },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function startNewChat() {
    setMessages([]);
    setActiveChatId(null);
  }

  function openChat(chat) {
    setActiveChatId(chat.id);
    setMessages(chat.messages);
  }

  function deleteChat(id) {
    setChats((prev) => prev.filter((chat) => chat.id !== id));
    if (id === activeChatId) {
      setMessages([]);
      setActiveChatId(null);
    }
  }

  const filteredChats = chats.filter((chat) =>
    chat.title.toLowerCase().includes(search.toLowerCase())
  );



  return (
    <div className="app-container">
      <header className="header">
        <div className="header-content">
          <h1>ChatBot_AI</h1>
          
        </div>
      </header>

      <div className="content">
        {/* Sidebar */}
        <aside className="sidebar">
          <button className="new-chat-btn" onClick={startNewChat}>
            + New Chat
          </button>

          <input
            className="search-input"
            placeholder="Search chats..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          <button
            className="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>

          <div className="chat-history">
            {filteredChats.map((chat) => (
              <div
                key={chat.id}
                className={`chat-item ${
                  chat.id === activeChatId ? "active" : ""
                }`}
              >
                <span onClick={() => openChat(chat)}>{chat.title}</span>
                <button
                  className="delete-btn"
                  onClick={() => deleteChat(chat.id)}
                >
                  🗑
                </button>
              </div>
            ))}
          </div>
        </aside>

        {/* Main */}
        <main className="main">
          <div className="chat-box">
            {messages.length === 0 ? (
              <div className="empty-chat">Start a conversation 👇</div>
            ) : (
              <div className="messages">
                {messages.map((msg, i) => (
                  <div
                    key={i}
                    className={`message ${
                      msg.isUser ? "user" : msg.isError ? "error" : "ai"
                    }`}
                  >
                    {msg.text}
                  </div>
                ))}
                {isLoading && (
                  <div className="message ai loader">
                    <span></span><span></span><span></span>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>
            )}
          </div>

          <form className="chat-form" onSubmit={handleSubmit}>
            <input
              ref={inputRef}
              className="chat-input"
              placeholder="Type your message..."
              disabled={isLoading}
            />
            <button className="send-btn" disabled={isLoading}>
              Send
            </button>
          </form>
        </main>
      </div>

      <footer className="footer">
        Powered by ChatBot-AI
      </footer>
    </div>
  );
}
