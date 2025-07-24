import { useEffect, useRef, useState } from 'react';

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState<string[]>([]);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    setMessages((prev) => [...prev, `You: ${input}`]);
    setInput('');

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query: input }),
      });

      const data = await res.json();
      setMessages((prev) => [...prev, `Bot: ${data.summary}`]);
    } catch (e) {
      console.log(e);
      setMessages((prev) => [...prev, `Bot: Failed to fetch response.`]);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50">
      {isOpen ? (
        <div className="w-72 bg-white border border-gray-300 rounded-lg shadow-lg p-3 pt-8 relative">
          <div className="absolute top-1 left-3 right-3 flex items-center justify-between">
            <span className="text-sm font-semibold text-gray-700">
              Conversational AI
            </span>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-500 text-2xl hover:text-red-500"
              aria-label="Close chat"
            >
              ×
            </button>
          </div>

          <div className="max-h-52 overflow-y-auto mb-2 space-y-1 text-sm">
            {messages.map((m, i) => (
              <div key={i} className="whitespace-pre-wrap">
                {m}
              </div>
            ))}
            <div ref={messagesEndRef} />
          </div>

          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            className="w-full px-2 py-1 border border-gray-300 rounded mb-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-400"
            placeholder="Ask a question..."
          />

          <button
            onClick={handleSend}
            className="w-full bg-blue-600 text-white text-sm py-1.5 rounded hover:bg-blue-700 transition"
          >
            Send
          </button>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-blue-600 text-white p-3 rounded-full text-lg shadow-lg hover:bg-blue-700 transition"
          aria-label="Open chat"
        >
          💬
        </button>
      )}
    </div>
  );
}
