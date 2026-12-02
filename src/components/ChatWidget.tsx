"use client";

import { useEffect, useRef, useState } from "react";
import { IconClose, IconArrow } from "./icons";

type Action = { label: string; href: string };
type Reply = { text: string; chips?: string[]; action?: Action };
type Msg = { from: "bot" | "user"; text: string; chips?: string[]; action?: Action };

const BOOK: Action = { label: "Book a free AI review", href: "/#contact" };

// ── Local knowledge base (no API, no cost) ────────────────────────────────
const KB: { patterns: string[]; reply: Reply }[] = [
  {
    patterns: ["price", "pricing", "cost", "how much", "budget", "rate", "fee", "charge"],
    reply: {
      text:
        "We work in fixed-price sprints:\n• Blueprint Sprint — $3,000 / 2 wks (plan & roadmap)\n• Launch Sprint — $6,000 / 3 wks (one production AI feature)\n• AI Audit — $3,000 / 2 wks\n• AI Care — $900/mo per capability\n\nLarger projects are scoped individually.",
      chips: ["How do you work?", "Book a call"],
      action: BOOK,
    },
  },
  {
    patterns: ["process", "approach", "how do you work", "how it works", "methodology", "steps", "how you work"],
    reply: {
      text:
        "Four steps: Assess → Integrate → Scale → Care. We find the highest-value AI feature, build it into your existing product (your cloud, your brand), prove it in production, then maintain it. No rip-and-replace, no endless pilots.",
      chips: ["What does it cost?", "See your work"],
    },
  },
  {
    patterns: ["contact", "talk", "call", "book", "hire", "get started", "start a project", "reach", "email", "meeting"],
    reply: {
      text:
        "Happy to help. Book a free AI review and we'll reply within one business day — or email bilalafzal@neuronixsolutions.com directly.",
      action: BOOK,
    },
  },
  {
    patterns: ["service", "what do you do", "offer", "capabilit", "do you do", "help with"],
    reply: {
      text:
        "We add production-grade AI into software you already run: in-product AI assistants & copilots, AI agents & workflow automation, RAG assistants over your private data, ChatGPT/Claude connectors, modernization, and AI strategy/audit.",
      chips: ["How much does it cost?", "How do you work?"],
    },
  },
  {
    patterns: ["rag", "agent", "chatbot", "copilot", "llm", "claude", "openai", "gpt", "automation", "vision", "model"],
    reply: {
      text:
        "Yes — that's our specialty. We build RAG assistants, autonomous agents (with human approval), in-product copilots, and ChatGPT/Claude connectors, all wired into your real data and workflows.",
      chips: ["See your work", "Book a call"],
      action: BOOK,
    },
  },
  {
    patterns: ["work", "case", "portfolio", "example", "project", "proof", "clients", "results"],
    reply: {
      text:
        "We've shipped AI into live products across fintech, logistics, healthcare, and e-commerce — e.g. a lending copilot (3× faster reviews) and a clinical document assistant in a HIPAA cloud. Take a look:",
      action: { label: "See case studies", href: "/#work" },
    },
  },
  {
    patterns: ["cloud", "data", "secure", "security", "privacy", "hipaa", "compliance", "own account"],
    reply: {
      text:
        "Everything runs in your own cloud account, under your brand — your data never leaves your environment. We build security, permissions, and audit logging in from day one.",
      chips: ["How do you work?"],
    },
  },
  {
    patterns: ["time", "long", "timeline", "fast", "weeks", "how quick", "duration", "when"],
    reply: {
      text:
        "Fast. A Blueprint Sprint takes 2 weeks and a Launch Sprint ships a working AI feature in 3 weeks. We start small, prove value, then scale.",
      chips: ["What does it cost?", "Book a call"],
    },
  },
  {
    patterns: ["team", "who are you", "people", "founder", "engineers"],
    reply: {
      text:
        "We're a senior team led by founder Muhammad Bilal, with engineers across AI/ML and production software — based in Lahore and Dubai, working worldwide.",
      chips: ["What do you do?"],
    },
  },
  {
    patterns: ["location", "office", "where", "based", "dubai", "lahore", "pakistan", "uae"],
    reply: {
      text:
        "We're based in Lahore, Pakistan and Dubai, UAE — and we work with clients worldwide.",
      chips: ["Book a call"],
    },
  },
];

const FALLBACK: Reply = {
  text:
    "I can help with what we do, pricing, how we work, our case studies, or booking a call. What would you like to know?",
  chips: ["What do you do?", "How much does it cost?", "Book a call"],
  action: BOOK,
};

function respond(q: string): Reply {
  const s = q.toLowerCase().trim();
  if (/\b(hi|hey|hello|salam|assalam|yo)\b/.test(s))
    return {
      text: "Hi! 👋 I'm the Neuronix assistant. Ask me about what we build, pricing, or how we work.",
      chips: ["What do you do?", "How much does it cost?", "Book a call"],
    };
  if (/(thank|thanks|thx|appreciate)/.test(s))
    return { text: "You're welcome! Anything else I can help with?", chips: ["Book a call"] };
  for (const item of KB) if (item.patterns.some((p) => s.includes(p))) return item.reply;
  return FALLBACK;
}

const GREETING: Msg = {
  from: "bot",
  text: "Hi! 👋 I'm the Neuronix assistant. How can I help you add AI to your product?",
  chips: ["What do you do?", "How much does it cost?", "How do you work?"],
};

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const logRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [msgs, typing]);

  useEffect(() => {
    if (open) setTimeout(() => inputRef.current?.focus(), 120);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const ask = (text: string) => {
    const q = text.trim();
    if (!q) return;
    setMsgs((m) => [...m, { from: "user", text: q }]);
    setInput("");
    setTyping(true);
    const reply = respond(q);
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { from: "bot", ...reply }]);
    }, 500);
  };

  return (
    <div className="cw">
      {open && (
        <div className="cw-panel" role="dialog" aria-label="Neuronix assistant">
          <div className="cw-head">
            <span className="cw-avatar">N</span>
            <div className="cw-head-text">
              <strong>Neuronix Assistant</strong>
              <span className="cw-status">
                <i /> Online
              </span>
            </div>
            <button className="cw-x" aria-label="Close chat" onClick={() => setOpen(false)}>
              <IconClose size={18} />
            </button>
          </div>

          <div className="cw-log" ref={logRef}>
            {msgs.map((m, i) => (
              <div key={i} className={`cw-row ${m.from === "user" ? "cw-row-user" : ""}`}>
                {m.from === "bot" && <span className="cw-avatar cw-avatar-sm">N</span>}
                <div className="cw-msg-wrap">
                  <div className={`cw-msg ${m.from === "bot" ? "cw-bot" : "cw-user"}`}>{m.text}</div>
                  {m.action && (
                    <a className="cw-action" href={m.action.href} onClick={() => setOpen(false)}>
                      {m.action.label} <IconArrow size={14} />
                    </a>
                  )}
                  {m.chips && m.chips.length > 0 && (
                    <div className="cw-chips">
                      {m.chips.map((c) => (
                        <button key={c} className="cw-chip" onClick={() => ask(c)}>
                          {c}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {typing && (
              <div className="cw-row">
                <span className="cw-avatar cw-avatar-sm">N</span>
                <div className="cw-msg cw-bot cw-typing">
                  <i /><i /><i />
                </div>
              </div>
            )}
          </div>

          <form
            className="cw-form"
            onSubmit={(e) => {
              e.preventDefault();
              ask(input);
            }}
          >
            <input
              ref={inputRef}
              className="cw-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about services, pricing…"
              aria-label="Type your message"
            />
            <button className="cw-send" aria-label="Send" disabled={!input.trim()}>
              <IconArrow size={18} />
            </button>
          </form>
          <div className="cw-foot">Instant answers · built-in, no cost</div>
        </div>
      )}

      <button
        className={`cw-launcher ${open ? "cw-launcher-open" : ""}`}
        aria-label={open ? "Close chat" : "Open chat assistant"}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {open ? (
          <IconClose size={22} />
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden>
            <path
              d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 9 9 0 0 1-3.8-.9L3 21l1.9-5.7a9 9 0 0 1-.9-3.8A8.38 8.38 0 0 1 12.5 3 8.38 8.38 0 0 1 21 11.5Z"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        )}
      </button>
    </div>
  );
}
