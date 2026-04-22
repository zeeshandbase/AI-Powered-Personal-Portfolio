"use client";

import { useRef, useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Bot, Send, User, Loader2, Mic, MicOff, Volume2, VolumeX } from "lucide-react";
import { cn } from "@/lib/utils";
import { useChat } from "@/lib/useChat";

const SUGGESTIONS = [
  "What AI projects has Zeeshan built?",
  "Tell me about his work at NAVTTC",
  "What is Agentic RAG?",
  "What is his tech stack?",
  "Is he available for hire?",
];

export default function ChatWidget() {
  const { messages, input, handleInputChange, handleSubmit, isLoading, error, setInput } =
    useChat();

  const bottomRef = useRef<HTMLDivElement>(null);
  const [listening, setListening] = useState(false);
  const [speaking, setSpeaking] = useState(false);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Voice input — Web Speech API
  const toggleVoice = () => {
    if (typeof window === "undefined") return;
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const win = window as any;
    const SR = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SR) return alert("Voice input not supported in this browser. Try Chrome.");

    if (listening) {
      setListening(false);
      return;
    }

    const recognition = new SR();
    recognition.lang = "en-US";
    recognition.continuous = false;
    recognition.interimResults = false;

    recognition.onresult = (e: { results: { [0]: { [0]: { transcript: string } } } }) => {
      const transcript = e.results[0][0].transcript;
      setInput(transcript);
    };
    recognition.onend = () => setListening(false);
    recognition.start();
    setListening(true);
  };

  // Text-to-speech — Web Speech API
  const speakText = (text: string) => {
    if (typeof window === "undefined" || !window.speechSynthesis) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "en-US";
    utter.rate = 0.95;
    utter.onend = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  const lastAiMessage = messages.filter((m) => m.role === "assistant").at(-1);

  return (
    <div className="flex flex-col h-[600px] rounded-2xl border border-[#1f1f1f] bg-[#0a0a0a] overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-5 py-4 border-b border-[#1f1f1f] bg-black">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-xl bg-[#FCB800]/10 border border-[#FCB800]/30 flex items-center justify-center">
            <Bot size={16} className="text-[#FCB800]" />
          </div>
          <div>
            <p className="text-white text-sm font-semibold">Zeeshan&apos;s AI Twin</p>
            <p className="text-[10px] text-[#FCB800] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#FCB800] animate-pulse" />
              Groq · Llama 3.3 70B · Free tier
            </p>
          </div>
        </div>
        {lastAiMessage && (
          <button
            onClick={() => speakText(lastAiMessage.content)}
            className="p-2 rounded-lg border border-[#1f1f1f] text-gray-500 hover:text-[#FCB800] hover:border-[#FCB800]/30 transition-colors"
            title="Listen to last response"
          >
            {speaking ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
        )}
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {messages.length === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <div className="flex items-start gap-3">
              <div className="w-7 h-7 rounded-full bg-[#FCB800]/10 flex items-center justify-center flex-shrink-0">
                <Bot size={12} className="text-[#FCB800]" />
              </div>
              <div className="bg-[#111] rounded-2xl rounded-tl-sm px-4 py-3 max-w-xs">
                <p className="text-sm text-gray-300">
                  Hi! I&apos;m Zeeshan&apos;s AI assistant. Ask me anything about his
                  skills, projects, or experience. 👋
                </p>
              </div>
            </div>

            <div className="pl-10 flex flex-wrap gap-2">
              {SUGGESTIONS.map((s) => (
                <button
                  key={s}
                  onClick={() => setInput(s)}
                  className="text-xs px-3 py-1.5 rounded-full border border-[#1f1f1f] text-gray-400 hover:border-[#FCB800]/40 hover:text-[#FCB800] transition-all"
                >
                  {s}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        <AnimatePresence>
          {messages.map((message) => (
            <motion.div
              key={message.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "flex items-start gap-3",
                message.role === "user" && "flex-row-reverse"
              )}
            >
              <div
                className={cn(
                  "w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0",
                  message.role === "assistant" ? "bg-[#FCB800]/10" : "bg-white/10"
                )}
              >
                {message.role === "assistant" ? (
                  <Bot size={12} className="text-[#FCB800]" />
                ) : (
                  <User size={12} className="text-white" />
                )}
              </div>
              <div
                className={cn(
                  "rounded-2xl px-4 py-3 max-w-[75%] text-sm leading-relaxed whitespace-pre-wrap",
                  message.role === "assistant"
                    ? "bg-[#111] text-gray-300 rounded-tl-sm"
                    : "bg-[#FCB800] text-black font-medium rounded-tr-sm"
                )}
              >
                {message.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isLoading && (
          <div className="flex items-start gap-3">
            <div className="w-7 h-7 rounded-full bg-[#FCB800]/10 flex items-center justify-center">
              <Bot size={12} className="text-[#FCB800]" />
            </div>
            <div className="bg-[#111] rounded-2xl rounded-tl-sm px-4 py-3">
              <div className="flex items-center gap-1">
                {[0, 1, 2].map((i) => (
                  <motion.div
                    key={i}
                    className="w-1.5 h-1.5 bg-[#FCB800] rounded-full"
                    animate={{ opacity: [0.3, 1, 0.3] }}
                    transition={{ repeat: Infinity, duration: 1, delay: i * 0.2 }}
                  />
                ))}
              </div>
            </div>
          </div>
        )}

        {error && (
          <p className="text-red-400 text-xs text-center px-4">
            ⚠ {error.message}. Make sure GROQ_API_KEY is set in .env.local
          </p>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Input */}
      <form
        onSubmit={handleSubmit}
        className="p-4 border-t border-[#1f1f1f] flex gap-2"
      >
        <button
          type="button"
          onClick={toggleVoice}
          className={cn(
            "p-2.5 rounded-xl border transition-all flex-shrink-0",
            listening
              ? "border-red-500 text-red-500 bg-red-500/10 animate-pulse"
              : "border-[#1f1f1f] text-gray-500 hover:text-[#FCB800] hover:border-[#FCB800]/30"
          )}
          title="Voice input"
        >
          {listening ? <MicOff size={15} /> : <Mic size={15} />}
        </button>

        <input
          value={input}
          onChange={handleInputChange}
          placeholder="Ask about Zeeshan..."
          className="flex-1 bg-[#111] border border-[#1f1f1f] rounded-xl px-4 py-2.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-[#FCB800]/50 transition-colors"
        />

        <button
          type="submit"
          disabled={isLoading || !input.trim()}
          className="p-2.5 rounded-xl bg-[#FCB800] text-black disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#e5a800] transition-colors flex-shrink-0"
        >
          {isLoading ? (
            <Loader2 size={15} className="animate-spin" />
          ) : (
            <Send size={15} />
          )}
        </button>
      </form>
    </div>
  );
}
