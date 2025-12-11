"use client";

import { AnimatePresence, motion } from "framer-motion";
import { FormEvent, useMemo, useState } from "react";

type Message = {
  sender: "user" | "bot";
  text: string;
};

const initialMessages: Message[] = [
  {
    sender: "bot",
    text: "Hi! I’m the AI assistant for Fahat. Ask about AI systems, backend builds, or automation.",
  },
];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);

  const placeholderReply = useMemo(
    () => [
      "I’ll route this to Fahat. Typically, he responds within a business day.",
      "This portfolio uses a placeholder model. A live endpoint can be plugged in easily.",
      "Need specifics? Share your stack, data sources, and success criteria.",
    ],
    []
  );

  const handleSend = (event: FormEvent) => {
    event.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const nextMessages: Message[] = [...messages, { sender: "user", text: trimmed }];
    setMessages(nextMessages);
    setInput("");
    setTyping(true);

    setTimeout(() => {
      const reply =
        placeholderReply[Math.floor(Math.random() * placeholderReply.length)];
      setMessages((prev) => [...prev, { sender: "bot", text: reply }]);
      setTyping(false);
    }, 700);
  };

  return (
    <>
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-6 z-50 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[#6a4fff] text-white shadow-[0_15px_60px_rgba(106,79,255,0.5)] transition hover:-translate-y-0.5 hover:bg-[#8b7bff]"
        aria-label="Open chatbot"
      >
        💬
      </button>

      <AnimatePresence>
        {open ? (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-24 right-6 z-50 w-[360px] max-w-[calc(100vw-32px)] overflow-hidden rounded-2xl border border-white/10 bg-[#0d0d0d] shadow-[0_25px_90px_rgba(0,0,0,0.65)]"
          >
            <div className="flex items-center justify-between border-b border-white/5 px-4 py-3">
              <div>
                <p className="text-sm font-semibold text-white">Chat with Fahat’s AI</p>
                <p className="text-xs text-[#b3b3b3]">
                  Placeholder only — connect a model endpoint later.
                </p>
              </div>
              <button
                onClick={() => setOpen(false)}
                className="rounded-full bg-white/5 px-2 py-1 text-xs text-[#b3b3b3] hover:bg-white/10"
              >
                Esc
              </button>
            </div>

            <div className="flex max-h-80 flex-col gap-3 overflow-y-auto px-4 py-4">
              {messages.map((msg, idx) => (
                <div
                  key={`${msg.sender}-${idx}-${msg.text.slice(0, 8)}`}
                  className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                      msg.sender === "user"
                        ? "bg-[#6a4fff] text-white"
                        : "bg-white/[0.06] text-[#d8d8d8] border border-white/5"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {typing ? (
                <div className="flex justify-start">
                  <div className="flex items-center gap-2 rounded-2xl border border-white/5 bg-white/[0.06] px-4 py-3 text-sm text-[#d8d8d8]">
                    <span className="inline-flex h-2 w-2 rounded-full bg-[#6a4fff] animate-[typing_1s_ease-in-out_infinite]" />
                    <span
                      className="inline-flex h-2 w-2 rounded-full bg-[#6a4fff]/80 animate-[typing_1s_ease-in-out_infinite]"
                      style={{ animationDelay: "0.2s" }}
                    />
                    <span
                      className="inline-flex h-2 w-2 rounded-full bg-[#6a4fff]/60 animate-[typing_1s_ease-in-out_infinite]"
                      style={{ animationDelay: "0.4s" }}
                    />
                    <span className="text-xs text-[#b3b3b3]">Typing…</span>
                  </div>
                </div>
              ) : null}
            </div>

            <form onSubmit={handleSend} className="border-t border-white/5 bg-black/60 px-4 py-3">
              <div className="flex items-center gap-3">
                <input
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about AI, backend, automation..."
                  className="flex-1 rounded-xl bg-white/[0.06] px-3 py-2 text-sm text-white outline-none ring-1 ring-white/10 focus:ring-[#6a4fff]/70"
                />
                <button
                  type="submit"
                  className="rounded-xl bg-[#6a4fff] px-4 py-2 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-[#8b7bff]"
                >
                  Send
                </button>
              </div>
            </form>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

