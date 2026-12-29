
"use client";

import { useState } from "react";
import type { Message } from "@/types/chat";
import MessageBubble from "./MessageBubble";
import { Send } from "lucide-react";

const initialMessages: Message[] = [
  {
    id: 1,
    role: "assistant",
    content:
      "Hello! I'm your property management assistant. How can I help you today?",
    timestamp: "11:00 AM",
  },
];

const suggestedPrompts = [
  "Show me pending maintenance requests",
  "Which leases are expiring soon?",
  "Summarize today's activities",
];

async function getAssistantResponse(message: string): Promise<string> {
  // Simulate an API request
  await new Promise((resolve) => setTimeout(resolve, 1000));

  if (message.toLowerCase().includes("maintenance")) {
    return "There are 5 pending maintenance requests. Two are marked as high priority.";
  }

  if (message.toLowerCase().includes("lease")) {
    return "There are 3 leases expiring within the next 30 days.";
  }

  return `I can help you with that. You asked: "${message}". This is a simulated AI response.`;
}

export default function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSend(messageText: string) {
    const trimmedMessage = messageText.trim();

    if (!trimmedMessage || isLoading) return;

    const userMessage: Message = {
      id: Date.now(),
      role: "user",
      content: trimmedMessage,
      timestamp: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    };

    setMessages((previous) => [...previous, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await getAssistantResponse(trimmedMessage);

      const assistantMessage: Message = {
        id: Date.now() + 1,
        role: "assistant",
        content: response,
        timestamp: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((previous) => [...previous, assistantMessage]);
    } catch {
      setMessages((previous) => [
        ...previous,
        {
          id: Date.now() + 1,
          role: "assistant",
          content: "Sorry, something went wrong. Please try again.",
          timestamp: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    handleSend(input);
  }

  return (
    <section className="mx-auto flex h-[calc(100vh-4rem)] w-full max-w-4xl flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      {/* Header */}
      <div className="border-b border-gray-200 px-6 py-4">
        <h1 className="text-lg font-semibold text-gray-900">
          AI Assistant
        </h1>
        <p className="text-sm text-gray-500">
          Ask questions about your properties and residents.
        </p>
      </div>

      {/* Messages */}
      <div className="flex-1 space-y-4 overflow-y-auto bg-gray-50 p-6">
        {messages.map((message) => (
          <MessageBubble key={message.id} message={message} />
        ))}

        {isLoading && (
          <div className="flex justify-start">
            <div className="rounded-2xl border bg-white px-4 py-3 text-sm text-gray-500">
              Assistant is typing...
            </div>
          </div>
        )}
      </div>

      {/* Suggested prompts */}
      {messages.length === 1 && (
        <div className="flex flex-wrap gap-2 border-t border-gray-100 px-6 py-3">
          {suggestedPrompts.map((prompt) => (
            <button
              key={prompt}
              type="button"
              onClick={() => handleSend(prompt)}
              disabled={isLoading}
              className="rounded-full border border-gray-200 px-3 py-2 text-xs text-gray-600 transition-colors hover:bg-gray-100 disabled:opacity-50"
            >
              {prompt}
            </button>
          ))}
        </div>
      )}

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="flex gap-3 border-t border-gray-200 p-4"
      >
        <input
          type="text"
          value={input}
          onChange={(event) => setInput(event.target.value)}
          placeholder="Ask your assistant..."
          disabled={isLoading}
          className="min-w-0 flex-1 rounded-lg border border-gray-300 px-4 py-3 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-gray-100"
        />

        <button
          type="submit"
          disabled={!input.trim() || isLoading}
          aria-label="Send message"
          className="rounded-lg bg-blue-600 px-4 text-white transition-colors hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Send size={18} />
        </button>
      </form>
    </section>
  );
}
