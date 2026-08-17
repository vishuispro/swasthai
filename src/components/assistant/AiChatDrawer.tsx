"use client";

import React, { useState } from "react";
import { Sparkles, Send, X, Bot, User, Wrench, ShieldAlert } from "lucide-react";

interface MessageItem {
  id: string;
  sender: "USER" | "ASSISTANT";
  content: string;
  toolCallsExecuted?: Array<{ tool: string; args: Record<string, unknown>; result: unknown }>;
}

interface AiChatDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onSendMessage: (query: string) => Promise<{
    message: string;
    toolCallsExecuted?: Array<{ tool: string; args: Record<string, unknown>; result: unknown }>;
    planUpdated?: boolean;
  }>;
  onPlanUpdatedNotification?: () => void;
}

export const AiChatDrawer: React.FC<AiChatDrawerProps> = ({
  isOpen,
  onClose,
  onSendMessage,
  onPlanUpdatedNotification,
}) => {
  const [inputQuery, setInputQuery] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [messages, setMessages] = useState<MessageItem[]>([
    {
      id: "msg_welcome",
      sender: "ASSISTANT",
      content:
        "Namaste! I am your SwasthAI Assistant. I can answer your lifestyle questions or dynamically adapt your daily plan (e.g. 'I can't go to gym', 'I only have 20 mins', 'I slept 5 hours'). How can I help today?",
    },
  ]);

  if (!isOpen) return null;

  const handleSend = async (queryToSend?: string) => {
    const q = queryToSend || inputQuery;
    if (!q.trim() || isLoading) return;

    const userMsgId = `user_${Date.now()}`;
    setMessages((prev) => [...prev, { id: userMsgId, sender: "USER", content: q }]);
    setInputQuery("");
    setIsLoading(true);

    try {
      const res = await onSendMessage(q);
      setMessages((prev) => [
        ...prev,
        {
          id: `ai_${Date.now()}`,
          sender: "ASSISTANT",
          content: res.message,
          toolCallsExecuted: res.toolCallsExecuted,
        },
      ]);

      if (res.planUpdated && onPlanUpdatedNotification) {
        onPlanUpdatedNotification();
      }
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          id: `ai_err_${Date.now()}`,
          sender: "ASSISTANT",
          content: "Sorry, I encountered an issue. Please try again.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex justify-end">
      <div className="w-full max-w-lg bg-white h-full shadow-2xl flex flex-col justify-between border-l border-slate-200">
        {/* Header */}
        <div className="p-4 bg-slate-900 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-lg bg-emerald-500/20 text-emerald-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm">SwasthAI Assistant</h3>
              <p className="text-[11px] text-slate-400">Context-Aware Tool-Calling Health Assistant</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg text-slate-400 hover:text-white transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message Stream */}
        <div className="flex-1 p-4 overflow-y-auto space-y-4 bg-slate-50/50">
          {messages.map((m) => (
            <div key={m.id} className={`flex gap-3 ${m.sender === "USER" ? "justify-end" : "justify-start"}`}>
              {m.sender === "ASSISTANT" && (
                <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0 text-xs font-bold shadow-sm">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div className="max-w-[85%] space-y-2">
                <div
                  className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                    m.sender === "USER"
                      ? "bg-emerald-600 text-white font-medium rounded-tr-none"
                      : "bg-white text-slate-800 border border-slate-200 rounded-tl-none shadow-sm"
                  }`}
                >
                  {m.content}
                </div>

                {/* Tool Execution Logs */}
                {m.toolCallsExecuted && m.toolCallsExecuted.length > 0 && (
                  <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl text-[11px] text-emerald-900 space-y-1">
                    <div className="font-bold flex items-center gap-1 text-emerald-700">
                      <Wrench className="w-3.5 h-3.5" /> Service Tool Executed:
                    </div>
                    {m.toolCallsExecuted.map((tc, idx) => (
                      <div key={idx} className="font-mono bg-white/80 p-1.5 rounded text-[10px] border border-emerald-200">
                        {tc.tool}({JSON.stringify(tc.args)}) → {JSON.stringify(tc.result)}
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {m.sender === "USER" && (
                <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center shrink-0 text-xs font-bold">
                  <User className="w-4 h-4" />
                </div>
              )}
            </div>
          ))}

          {isLoading && (
            <div className="flex gap-3 justify-start">
              <div className="w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center shrink-0">
                <Bot className="w-4 h-4 animate-spin" />
              </div>
              <div className="p-3 bg-white border border-slate-200 rounded-2xl text-xs text-slate-500 animate-pulse">
                SwasthAI is processing your query &amp; evaluating daily plan state...
              </div>
            </div>
          )}
        </div>

        {/* Quick Suggestion Pills */}
        <div className="px-4 py-2 bg-white border-t border-slate-100 flex items-center gap-2 overflow-x-auto">
          <button
            onClick={() => handleSend("I can't go to gym today")}
            className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full text-[11px] font-medium whitespace-nowrap"
          >
            I can't go to gym today
          </button>
          <button
            onClick={() => handleSend("I slept only 5 hours")}
            className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full text-[11px] font-medium whitespace-nowrap"
          >
            I slept only 5 hours
          </button>
          <button
            onClick={() => handleSend("I don't eat paneer")}
            className="px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-full text-[11px] font-medium whitespace-nowrap"
          >
            I don't eat paneer
          </button>
        </div>

        {/* Input Bar */}
        <div className="p-4 bg-white border-t border-slate-200">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask lifestyle advice or request plan changes..."
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              className="flex-1 px-3.5 py-2.5 text-xs rounded-xl border border-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-500"
            />
            <button
              type="submit"
              disabled={isLoading || !inputQuery.trim()}
              className="p-2.5 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl disabled:opacity-50 transition-all shadow-sm"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
