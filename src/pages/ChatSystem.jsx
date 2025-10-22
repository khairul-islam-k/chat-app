import React, { useEffect, useRef, useState } from "react";
import connectWS from "../hooks/ws";
import useAuth from "../hooks/useAuth";

const ChatSystem = () => {
  const {user} = useAuth();
  console.log(user);
  const socket = useRef(null);
  const myEmail = "khairul@example.com";

  // Dummy groups
  // const groups = [
  //   { id: 2, name: "Design Team", image: "https://i.pravatar.cc/50?img=2" }
  // ];

  const groups = [
    user
  ];

  // Dummy messages
  const [messages, setMessages] = useState([
    {
      id: 1,
      name: "Khairul Islam",
      senderEmail: "khairul@example.com",
      text: "Hey everyone 👋",
      date: "2025-10-18T10:20:00Z",
    },
    {
      id: 2,
      name: "Ayesha Akter",
      senderEmail: "ayesha@example.com",
      text: "Hi Khairul! How's the new project?",
      date: "2025-10-18T10:21:10Z",
    },
  ]);

  const [selectedGroup, setSelectedGroup] = useState(null);
  const [newMessage, setNewMessage] = useState("");

  const formatTime = (isoDate) => {
    const date = new Date(isoDate);
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  };

  const handleSend = () => {
    if (!newMessage.trim()) return;
    const newMsg = {
      id: Date.now(),
      name: "Khairul Islam",
      senderEmail: myEmail,
      text: newMessage,
      date: new Date().toISOString(),
    };
    setMessages([...messages, newMsg]);
    setNewMessage("");
  };

  useEffect(() => {
    socket.current = connectWS();
  },[socket])

  return (
    <div className="h-screen bg-gray-100 flex flex-col md:flex-row">
      {/* LEFT SIDEBAR (Groups List) */}
      <div
        className={`w-full md:w-1/3 bg-white border-r border-gray-200 p-4 flex flex-col transition-all duration-300 ${selectedGroup ? "hidden md:flex" : "flex"}`}
      >
        <h2 className="text-lg font-semibold mb-4 text-center md:text-left">
          Groups
        </h2>

        <div className="flex flex-col gap-2 overflow-y-auto">
          {groups.map((group) => (
            <div
              key={group.id}
              onClick={() => setSelectedGroup(group)}
              className={`flex items-center gap-3 p-2 rounded-lg cursor-pointer transition ${
                selectedGroup?.id === group.id
                  ? "bg-blue-100"
                  : "hover:bg-gray-100"
              }`}
            >
              <img
                src={group.image}
                alt={group.name}
                className="w-10 h-10 rounded-full"
              />
              <p className="font-medium">{group.name}</p>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT SIDE (Chat Window) */}
      <div
        className={`flex-1 flex flex-col bg-gray-50 ${
          selectedGroup ? "flex" : "hidden md:flex"
        }`}
      >
        {/* Header */}
        {selectedGroup && (
          <div className="flex items-center justify-between bg-white border-b border-gray-200 p-4 shadow-sm">
            <div className="flex items-center gap-3">
              <img
                src={selectedGroup.image}
                alt={selectedGroup.name}
                className="w-10 h-10 rounded-full"
              />
              <h3 className="text-lg font-semibold">{selectedGroup.name}</h3>
            </div>

            {/* Back button for mobile */}
            <button
              onClick={() => setSelectedGroup(null)}
              className="md:hidden text-sm bg-gray-200 px-3 py-1 rounded-lg hover:bg-gray-300"
            >
              Back
            </button>
          </div>
        )}

        {/* Messages Section */}
        {selectedGroup && (
          <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3">
            {messages.map((msg) => {
              const isMine = msg.senderEmail === myEmail;
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    isMine ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`p-3 rounded-2xl max-w-[80%] ${
                      isMine
                        ? "bg-blue-500 text-white rounded-br-none"
                        : "bg-gray-200 text-black rounded-bl-none"
                    }`}
                  >
                    <p className="font-semibold">{msg.name}</p>
                    <p>{msg.text}</p>
                    <p className="text-xs text-gray-700 mt-1 text-right">
                      {formatTime(msg.date)}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Bottom Input */}
        {selectedGroup && (
          <div className="p-4 bg-white border-t border-gray-200 flex items-center gap-2">
            <textarea
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Type a message..."
              className="flex-1 resize-none border border-gray-300 rounded-lg p-2 h-12 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              onClick={handleSend}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition"
            >
              Send
            </button>
          </div>
        )}

        {/* Empty State */}
        {!selectedGroup && (
          <div className="hidden md:flex flex-1 items-center justify-center text-gray-400 text-lg">
            Select a group to start chatting 💬
          </div>
        )}
      </div>
    </div>
  );
};

export default ChatSystem;
