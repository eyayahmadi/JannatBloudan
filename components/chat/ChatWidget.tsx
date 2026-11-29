"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import Link from "next/link"
import { ArrowRight, MessageCircle, Mic, RotateCcw, Send, Sparkles, X } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cn } from "@/lib/utils"

type QuickAction = {
  label: string
  href: string
}

type ChatMessage = {
  id: string
  sender: "user" | "bot"
  text: string
  lang?: string
  agentUsed?: string
  quickActions?: QuickAction[]
}

type BotResponse = {
  reply: string
  intent: string
  lang: string
  sentiment: {
    label: string
    score: number
  }
  source?: "llm" | "rules"
  agentUsed?: string
  quickActions?: QuickAction[]
}

const STARTER_PROMPTS = [
  "Quels sont vos plats populaires ?",
  "Horaires & adresse du restaurant",
  "Je veux réserver une table",
  "Recommande-moi un plat halal",
]

const AGENT_BADGES: Record<string, string> = {
  agent_chatbot: "Assistant Jannat",
  agent_recommendation: "Agent Recommandation",
  agent_reservation: "Agent Réservation",
}

function makeId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  sender: "bot",
  agentUsed: "agent_chatbot",
  text: "Bonjour et bienvenue chez Jannat Bloudan ! Je peux vous guider sur notre carte, recommander un plat ou préparer votre réservation (FR / EN / DE / AR).",
  quickActions: [
    { label: "Voir la carte", href: "/menu" },
    { label: "Réserver une table", href: "/reservation" },
  ],
}

export function ChatWidget() {
  const sessionId = useMemo(() => makeId(), [])
  const [isOpen, setIsOpen] = useState(false)
  const [input, setInput] = useState("")
  const [loading, setLoading] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE])
  const scrollRef = useRef<HTMLDivElement | null>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages, loading, isOpen])

  const toggleVoice = () => {
    if (typeof window === "undefined") return
    const SpeechRecognition =
      (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
    if (!SpeechRecognition) {
      setMessages((prev) => [
        ...prev,
        {
          id: makeId(),
          sender: "bot",
          text: "La reconnaissance vocale n'est pas prise en charge par ce navigateur.",
        },
      ])
      return
    }
    if (isListening) {
      setIsListening(false)
      return
    }
    const recognition = new SpeechRecognition()
    recognition.lang = "fr-FR"
    recognition.continuous = false
    recognition.interimResults = false
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript
      setInput(transcript)
      setIsListening(false)
    }
    recognition.onerror = () => setIsListening(false)
    recognition.onend = () => setIsListening(false)
    recognition.start()
    setIsListening(true)
  }

  const sendMessage = async (overrideText?: string) => {
    const text = (overrideText ?? input).trim()
    if (!text || loading) return

    setMessages((prev) => [...prev, { id: makeId(), sender: "user", text }])
    if (!overrideText) setInput("")
    setLoading(true)

    try {
      const res = await fetch("/api/chatbot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: text, role: "client", sessionId }),
      })
      const data = (await res.json()) as BotResponse | { error: string }

      if (!res.ok || !("reply" in data)) {
        throw new Error("error" in data ? data.error : "Assistant indisponible")
      }

      setMessages((prev) => [
        ...prev,
        {
          id: makeId(),
          sender: "bot",
          text: data.reply,
          lang: data.lang,
          agentUsed: data.agentUsed,
          quickActions: Array.isArray(data.quickActions) ? data.quickActions : undefined,
        },
      ])
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: makeId(),
          sender: "bot",
          text: "Je ne peux pas répondre pour le moment. Réessayez dans quelques secondes ou consultez directement notre menu.",
          quickActions: [{ label: "Voir le menu", href: "/menu" }],
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  const resetChat = () => {
    setMessages([INITIAL_MESSAGE])
    setInput("")
  }

  return (
    <div className="fixed bottom-20 right-4 z-40 md:bottom-6 md:right-6">
      {isOpen && (
        <div
          role="dialog"
          aria-label="Assistant Jannat Bloudan"
          className="mb-3 flex w-[360px] max-w-[calc(100vw-2rem)] flex-col overflow-hidden rounded-2xl border border-amber-900/15 bg-card shadow-[var(--elevation-lg)] animate-scale-in dark:border-amber-200/15"
        >
          {/* Warm Espresso Header */}
          <div className="flex items-center justify-between bg-[linear-gradient(135deg,#1E1612_0%,#5B3A26_65%,#744E36_100%)] px-4 py-3 text-[#FFF9F0]">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-white/12 ring-1 ring-[#D9B76A]/40">
                <Sparkles className="h-4 w-4 text-[#F8E2B0]" />
              </span>
              <div className="min-w-0 leading-tight">
                <p className="truncate text-sm font-semibold">Assistant Jannat Bloudan</p>
                <p className="flex items-center gap-1.5 text-[11px] text-[#E6D5C1]">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  FR · EN · DE · AR
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={resetChat}
                title="Nouvelle conversation"
                aria-label="Nouvelle conversation"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#E6D5C1] transition hover:bg-white/10 hover:text-white"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Fermer l'assistant"
                className="flex h-8 w-8 items-center justify-center rounded-lg text-[#E6D5C1] transition hover:bg-white/10 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div
            ref={scrollRef}
            className="max-h-[340px] min-h-[220px] space-y-3 overflow-y-auto bg-[#FAF6F0]/70 p-3.5 dark:bg-background/60"
          >
            {messages.map((m) => {
              const isArabic = m.lang === "ar" || /[\u0600-\u06FF]/.test(m.text)
              return (
                <div
                  key={m.id}
                  className={cn("flex flex-col gap-1.5", m.sender === "user" ? "items-end" : "items-start")}
                >
                  {m.sender === "bot" && m.agentUsed && AGENT_BADGES[m.agentUsed] ? (
                    <span className="px-1 text-[10px] font-semibold uppercase tracking-wider text-amber-900/50 dark:text-amber-200/55">
                      {AGENT_BADGES[m.agentUsed]}
                    </span>
                  ) : null}
                  <div
                    dir={isArabic ? "rtl" : "ltr"}
                    className={cn(
                      "max-w-[88%] whitespace-pre-line rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed",
                      m.sender === "user"
                        ? "rounded-br-sm bg-[color:var(--suite-sidebar-active)] text-[#FFF9F0] shadow-xs"
                        : "rounded-bl-sm border border-amber-900/10 bg-white text-amber-950 shadow-2xs dark:border-amber-200/10 dark:bg-card dark:text-amber-50",
                    )}
                  >
                    {m.text}
                  </div>
                  {m.sender === "bot" && m.quickActions && m.quickActions.length > 0 ? (
                    <div className="flex flex-wrap gap-1.5 pt-0.5">
                      {m.quickActions.map((act) => (
                        <Link
                          key={`${m.id}-${act.href}-${act.label}`}
                          href={act.href}
                          onClick={() => setIsOpen(false)}
                          className="inline-flex items-center gap-1 rounded-full border border-[color:var(--lux-gold)]/45 bg-white px-2.5 py-1 text-xs font-medium text-amber-950 transition hover:border-[color:var(--lux-gold)] hover:bg-[#FAF6F0] dark:bg-card dark:text-amber-100"
                        >
                          {act.label}
                          <ArrowRight className="h-3 w-3 opacity-70" />
                        </Link>
                      ))}
                    </div>
                  ) : null}
                </div>
              )
            })}

            {loading ? (
              <div className="flex items-start">
                <div className="inline-flex items-center gap-1.5 rounded-2xl rounded-bl-sm border border-amber-900/10 bg-white px-3.5 py-2.5 dark:border-amber-200/10 dark:bg-card">
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[color:var(--lux-gold)]" style={{ animationDelay: "0ms" }} />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[color:var(--lux-gold)]" style={{ animationDelay: "120ms" }} />
                  <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-[color:var(--lux-gold)]" style={{ animationDelay: "240ms" }} />
                </div>
              </div>
            ) : null}
          </div>

          {/* Starter chips when conversation just began */}
          {messages.length <= 1 && !loading ? (
            <div className="flex flex-wrap gap-1.5 border-t border-amber-900/8 bg-card px-3 py-2 dark:border-amber-200/8">
              {STARTER_PROMPTS.map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => void sendMessage(q)}
                  className="rounded-full border border-amber-900/12 bg-[#FAF6F0] px-2.5 py-1 text-[11px] font-medium text-amber-950/85 transition hover:border-[color:var(--lux-gold)]/60 hover:bg-white dark:border-amber-200/15 dark:bg-white/[0.04] dark:text-amber-100"
                >
                  {q}
                </button>
              ))}
            </div>
          ) : null}

          {/* Input Bar */}
          <div className="flex items-center gap-1.5 border-t border-amber-900/10 bg-card p-2.5 dark:border-amber-200/10">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Posez votre question…"
              className="h-9 flex-1 text-sm"
              onKeyDown={(e) => {
                if (e.key === "Enter") void sendMessage()
              }}
            />
            <Button
              type="button"
              size="icon-sm"
              variant={isListening ? "destructive" : "outline"}
              onClick={toggleVoice}
              disabled={loading}
              aria-label="Saisie vocale"
              className={cn("shrink-0", isListening && "animate-pulse")}
            >
              <Mic className="h-4 w-4" />
            </Button>
            <Button
              type="button"
              size="icon-sm"
              onClick={() => void sendMessage()}
              disabled={loading || !input.trim()}
              aria-label="Envoyer"
              className="shrink-0"
            >
              <Send className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      <Button
        type="button"
        onClick={() => setIsOpen((v) => !v)}
        aria-label={isOpen ? "Fermer l'assistant" : "Ouvrir l'assistant restaurant"}
        className="h-13 w-13 rounded-full bg-[linear-gradient(135deg,#1E1612_0%,#744E36_60%,#C9A24C_100%)] text-[#FFF9F0] shadow-[var(--elevation-lg)] ring-2 ring-[color:var(--lux-gold)]/45 hover:brightness-110"
      >
        {isOpen ? <X className="h-5 w-5" /> : <MessageCircle className="h-5 w-5" />}
      </Button>
    </div>
  )
}
