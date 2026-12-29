
import type { Message } from "@/types/chat";

interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`max-w-[80%] rounded-2xl px-4 py-3 ${
          isUser
            ? "bg-blue-600 text-white"
            : "border border-gray-200 bg-white text-gray-800"
        }`}
      >
        <p className="whitespace-pre-wrap text-sm">{message.content}</p>
        <p
          className={`mt-2 text-xs ${
            isUser ? "text-blue-100" : "text-gray-400"
          }`}
        >
          {message.timestamp}
        </p>
      </div>
    </div>
  );
}
