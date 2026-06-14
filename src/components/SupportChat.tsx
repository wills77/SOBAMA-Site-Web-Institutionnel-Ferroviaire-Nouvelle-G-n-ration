import React, { useState, useRef, useEffect } from "react";
import { FAQS } from "../data";
import { Language } from "../types";
import { Send, HelpCircle, User, Bot, AlertTriangle, ChevronDown, ChevronUp, MessageSquare, Loader2, Sparkles } from "lucide-react";

interface SupportChatProps {
  lang: Language;
  t: any;
}

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function SupportChat({ lang, t }: SupportChatProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: lang === "FR"
        ? "Bonjour ! Je suis l'assistant IA officiel de la SOBAMA. Comment puis-je vous renseigner sur nos liaisons, classes de voyage, réservation de billets ou nos services de Fret ?"
        : "Hello! I am the official SOBAMA AI Assistant. How can I help you regarding our passenger services, fares, or cargo operations today?"
    }
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [activeFaqIndex, setActiveFaqIndex] = useState<number | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const userText = inputText.trim();
    setInputText("");

    // Add user message to history
    const updatedMessages = [...messages, { role: "user", content: userText } as Message];
    setMessages(updatedMessages);
    setIsTyping(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: updatedMessages }),
      });

      if (!response.ok) {
        throw new Error("Erreur de communication serveur.");
      }

      const data = await response.json();
      setMessages((prev) => [
        ...prev,
        { role: "assistant", content: data.text || "Désolé, je n'ai pas pu générer de réponse." }
      ]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: lang === "FR"
            ? "Erreur : Je n'arrive pas à joindre le serveur central de la SOBAMA. Veuillez re-essayer plus tard ou utiliser les raccourcis tarifs et horaires."
            : "Error: Unreached general railway services server. Kindly query after short adjustments."
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleFaqClick = (index: number) => {
    setActiveFaqIndex(activeFaqIndex === index ? null : index);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-fade-in" id="assistance-chats">
      
      {/* LEFT COLUMN: FAQ ACCORDIONS */}
      <div className="lg:col-span-5 space-y-6">
        <div className="p-6 bg-[#12131a] rounded-2xl border border-white/5 space-y-2">
          <HelpCircle className="text-sobama-orange w-8 h-8" />
          <h3 className="text-xl font-display font-medium text-white tracking-tight">
            {t.faqTitle}
          </h3>
          <p className="text-xs text-gray-400">
            {lang === "FR" ? "Accédez instantanément aux questions les plus récurrentes posées par nos passagers." : "Quick-access manuals compiled directly from administrative updates."}
          </p>
        </div>

        <div className="space-y-3.5">
          {FAQS.map((faq, index) => {
            const isOpen = activeFaqIndex === index;
            return (
              <div
                key={index}
                className="bg-[#12131a] border border-white/5 rounded-xl overflow-hidden transition-all duration-300"
              >
                <button
                  onClick={() => handleFaqClick(index)}
                  className="w-full p-4 text-left flex justify-between items-center text-sm font-semibold text-white hover:bg-white/5 transition-all text-xs"
                >
                  <span className="pr-4">{lang === "FR" ? faq.question : faq.questionEN}</span>
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-sobama-orange shrink-0" />
                  ) : (
                    <ChevronDown className="w-4 h-4 text-gray-400 shrink-0" />
                  )}
                </button>

                {isOpen && (
                  <div className="p-4 pt-0 text-xs text-gray-400 leading-relaxed border-t border-white/5 bg-[#141520]/40">
                    {lang === "FR" ? faq.answer : faq.answerEN}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* RIGHT COLUMN: INTELLIGENT CHAT CONSOLE */}
      <div className="lg:col-span-7 bg-[#12131a] rounded-2xl border border-white/5 flex flex-col h-[520px] shadow-2xl overflow-hidden">
        
        {/* Terminal top header */}
        <div className="p-4 bg-gradient-to-r from-sobama-blue to-[#141824] border-b border-white/5 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-3 h-3 rounded-full bg-sobama-orange animate-pulse" />
            <div>
              <span className="text-white text-xs font-bold font-display flex items-center gap-1">
                {lang === "FR" ? "Conseiller IA SOBAMA" : "SOBAMA Institutional Bot Advisor"}
                <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
              </span>
              <span className="text-[10px] text-gray-400 font-mono block">Powered by Gemini 3.5 Flash</span>
            </div>
          </div>

          <div className="text-[10px] text-gray-400 font-mono">
            {lang === "FR" ? "Service en ligne 24h/7" : "Interactive IA Terminal 24/7"}
          </div>
        </div>

        {/* Dynamic messages box scrolling */}
        <div className="flex-1 p-5 overflow-y-auto space-y-4 bg-[#0a0a0f]">
          {messages.map((msg, index) => {
            const isUser = msg.role === "user";
            return (
              <div
                key={index}
                className={`flex gap-3 items-start max-w-[85%] ${
                  isUser ? "ml-auto flex-row-reverse" : "mr-auto"
                }`}
              >
                {/* Avatar */}
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                    isUser
                      ? "bg-sobama-orange/10 border-sobama-orange/20 text-sobama-orange"
                      : "bg-sobama-blue/10 border-sobama-blue-light/20 text-sobama-blue-light"
                  }`}
                >
                  {isUser ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>

                {/* Message Bubble box */}
                <div
                  className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                    isUser
                      ? "bg-sobama-orange/20 text-white rounded-tr-none border border-sobama-orange/25"
                      : "bg-[#161722] text-gray-300 rounded-tl-none border border-white/5"
                  }`}
                >
                  {/* Handle newline formatting in responses beautifully */}
                  <p className="whitespace-pre-line text-[11px]">{msg.content}</p>
                </div>
              </div>
            );
          })}

          {isTyping && (
            <div className="flex gap-3 items-start max-w-[80%] mr-auto animate-pulse">
              <div className="w-8 h-8 rounded-lg bg-sobama-blue/15 border border-white/5 flex items-center justify-center text-blue-400 shrink-0">
                <Loader2 className="w-4 h-4 animate-spin" />
              </div>
              <div className="p-3.5 bg-[#161722] text-gray-400 text-xs rounded-2xl rounded-tl-none border border-white/5 italic flex items-center gap-2">
                <span>{lang === "FR" ? "Le conseiller rédige sa réponse..." : "Advisor is typing..."}</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Bottom Input form */}
        <form onSubmit={handleSendMessage} className="p-3 bg-[#12131a] border-t border-white/10 flex gap-2">
          <input
            type="text"
            placeholder={t.chatPlaceholder}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 bg-[#181922] text-white text-xs px-4 py-2.5 rounded-xl border border-white/10 focus:outline-none focus:border-sobama-blue-light transition-all"
          />
          <button
            type="submit"
            className="w-10 h-10 bg-sobama-blue hover:bg-sobama-blue-light text-white rounded-xl flex items-center justify-center transition-all cursor-pointer shrink-0"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>

      </div>

    </div>
  );
}
