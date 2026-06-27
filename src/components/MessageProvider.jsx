import { AnimatePresence } from "motion/react";
import React, { createContext, useState, useContext, useCallback } from "react";
import MessageBox from "./MessageBox";

const MessageContext = createContext();

export function MessageProvider({ children }) {
  const [messages, setMessages] = useState([]);

  const addMessage = useCallback((text, isError = false) => {
    const id = Date.now();

    setMessages((prev) => [...prev, { id: id, text: text, isError: isError }]);

    setTimeout(() => {
      setMessages((prev) => prev.filter((message) => message.id !== id));
    }, 1500);
  }, []);

  return (
    <MessageContext.Provider value={{ addMessage }}>
      {children}
      <div className="fixed bottom-10 right-10 z-40 flex flex-col items-end gap-1.5 pointer-events-none">
        <AnimatePresence>
          {messages.map((message) => (
            <MessageBox
              key={message.id}
              messageText={message.text}
              isError={message.isError}
            />
          ))}
        </AnimatePresence>
      </div>
    </MessageContext.Provider>
  );
}

export const useMessage = () => {
  const context = useContext(MessageContext);
  if (!context) {
    throw new Error("useMessage must be used within a MessageProvider");
  }
  return context;
};
