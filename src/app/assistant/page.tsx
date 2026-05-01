"use client";

import { useState } from "react";
import { PageFrame } from "@/components/page-frame";
import { respondToStaffChat } from "@/lib/laundry";

const voiceScripts = [
  "One silk dress with express handling and stain removal.",
  "Three shirts for Maya Chen with folding and premium detergent.",
  "Add a blanket for Noah Carter and estimate delivery.",
];

export default function AssistantPage() {
  const [chatInput, setChatInput] = useState("What should we upsell for this order?");
  const [voiceTranscript, setVoiceTranscript] = useState(voiceScripts[0]);
  const [chatLog, setChatLog] = useState([
    { role: "assistant", text: "AI assistant online. Ask me about pricing, delivery ETA, or upsells." },
  ]);

  function sendChat() {
    const reply = respondToStaffChat(chatInput);
    setChatLog((current) => [...current, { role: "user", text: chatInput }, { role: "assistant", text: reply }]);
    setChatInput("");
  }

  return (
    <PageFrame
      eyebrow="AI assistant"
      title="Staff co-pilot"
      description="Chat and voice tools live on their own page, so the rest of the app stays uncluttered."
    >
      <div className="grid gap-6 xl:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-4xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6">
          <div className="max-h-115 space-y-3 overflow-auto pr-1">
            {chatLog.map((message, index) => (
              <div
                key={`${message.role}-${index}`}
                className={[
                  "rounded-2xl px-4 py-3 text-sm leading-6",
                  message.role === "assistant" ? "bg-cyan-400/10 text-cyan-50" : "ml-auto max-w-[90%] bg-white/10 text-white",
                ].join(" ")}
              >
                {message.text}
              </div>
            ))}
          </div>

          <div className="mt-4 flex gap-2">
            <input
              value={chatInput}
              onChange={(event) => setChatInput(event.target.value)}
              className="min-w-0 flex-1 rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none placeholder:text-white/30 focus:border-cyan-400/50"
              placeholder="Ask the assistant anything"
            />
            <button onClick={sendChat} className="rounded-2xl bg-white px-4 py-3 text-sm font-medium text-slate-950">
              Send
            </button>
          </div>
        </section>

        <aside className="space-y-6">
          <div className="rounded-4xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6">
            <div className="text-xs uppercase tracking-[0.3em] text-cyan-300/80">Voice input</div>
            <div className="mt-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-white/70">“{voiceTranscript}”</div>
            <div className="mt-4 space-y-2">
              {voiceScripts.map((script) => (
                <button
                  key={script}
                  onClick={() => setVoiceTranscript(script)}
                  className="w-full rounded-2xl border border-white/10 bg-slate-950/45 px-4 py-3 text-left text-sm text-white/70 transition hover:bg-white/10"
                >
                  {script}
                </button>
              ))}
            </div>
          </div>

          <div className="rounded-4xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6">
            <div className="text-xs uppercase tracking-[0.3em] text-cyan-300/80">Quick prompts</div>
            <div className="mt-4 flex flex-wrap gap-2">
              {["How do I price this?", "Are we busy?", "Suggest upsell"].map((prompt) => (
                <button
                  key={prompt}
                  onClick={() => setChatInput(prompt)}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-white/65 hover:bg-white/10"
                >
                  {prompt}
                </button>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </PageFrame>
  );
}