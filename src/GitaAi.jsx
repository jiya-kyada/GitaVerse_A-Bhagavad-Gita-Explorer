import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  getChapter,
  getVerse,
  pickChapterSummary,
  pickChapterTitle,
  pickTranslation,
} from "./api";
import { useAppContext } from "./AppContext";
import {
  getGitaReply,
  parseGitaReference,
  SUGGESTED_QUESTIONS,
} from "./gitaWisdom";

const STORAGE_KEY = "gita-ai-recent-chats";
const MAX_CHATS = 20;

function loadStoredChats() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = JSON.parse(raw || "[]");
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (chat) =>
        chat &&
        typeof chat.id === "string" &&
        typeof chat.title === "string" &&
        Array.isArray(chat.messages)
    );
  } catch {
    return [];
  }
}

function makeChatId() {
  return `chat-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function makeChatTitle(text) {
  const cleaned = text.trim().replace(/\s+/g, " ");
  return cleaned.length > 42 ? `${cleaned.slice(0, 42)}...` : cleaned;
}

export default function GitaAI() {
  const { language } = useAppContext();
  const [chats, setChats] = useState(() => loadStoredChats());
  const [activeChatId, setActiveChatId] = useState(null);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const scrollRef = useRef(null);
  const inputRef = useRef(null);
  const timerRef = useRef(null);
  const mountedRef = useRef(true);
  const requestIdRef = useRef(0);

  const activeChat = chats.find((c) => c.id === activeChatId) || null;
  const messages = activeChat?.messages || [];
  const hasMessages = messages.length > 0;

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(chats));
    } catch {
      // Ignore storage quota / privacy-mode errors gracefully.
    }
  }, [chats]);

  useEffect(() => {
    scrollRef.current?.scrollTo({
      top: scrollRef.current.scrollHeight,
      behavior: "smooth",
    });
  }, [messages.length, isTyping]);

  const appendMessage = (chatId, message, fallbackTitle) => {
    setChats((prev) => {
      const exists = prev.some((c) => c.id === chatId);
      const now = Date.now();
      if (!exists) {
        const newChat = {
          id: chatId,
          title: makeChatTitle(fallbackTitle || message.text || "New Chat"),
          messages: [message],
          updatedAt: now,
        };
        return [newChat, ...prev].slice(0, MAX_CHATS);
      }

      const updated = prev.map((c) =>
        c.id === chatId
          ? { ...c, messages: [...c.messages, message], updatedAt: now }
          : c
      );
      updated.sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0));
      return updated.slice(0, MAX_CHATS);
    });
  };

  const startNewChat = () => {
    requestIdRef.current += 1;
    if (timerRef.current) clearTimeout(timerRef.current);
    setActiveChatId(null);
    setInput("");
    setIsTyping(false);
    inputRef.current?.focus();
  };

  const openChat = (chatId) => {
    requestIdRef.current += 1;
    if (timerRef.current) clearTimeout(timerRef.current);
    setIsTyping(false);
    setActiveChatId(chatId);
    setInput("");
  };

  const deleteChat = (e, chatId) => {
    e.stopPropagation();
    setChats((prev) => prev.filter((c) => c.id !== chatId));
    if (activeChatId === chatId) {
      requestIdRef.current += 1;
      if (timerRef.current) clearTimeout(timerRef.current);
      setActiveChatId(null);
      setIsTyping(false);
    }
  };

  const askQuestion = async (rawText) => {
    const trimmed = rawText.trim();
    if (!trimmed || isTyping) return;

    const reqId = ++requestIdRef.current;
    const targetChatId = activeChatId || makeChatId();
    if (!activeChatId) {
      setActiveChatId(targetChatId);
    }

    appendMessage(targetChatId, { role: "user", text: trimmed }, trimmed);
    setInput("");
    setIsTyping(true);

    const ref = parseGitaReference(trimmed);

    if (ref?.type === "invalid_chapter") {
      timerRef.current = setTimeout(() => {
        if (!mountedRef.current) return;
        appendMessage(targetChatId, {
          role: "bot",
          text: `The Bhagavad Gita has 18 chapters (1–18), so chapter ${ref.chapter} doesn't exist. Try asking for a chapter between 1 and 18, like "chapter 2" or "2.47".`,
        });
        setIsTyping(false);
      }, 280);
      return;
    }

    if (ref?.type === "invalid_verse") {
      timerRef.current = setTimeout(() => {
        if (!mountedRef.current) return;
        appendMessage(targetChatId, {
          role: "bot",
          text: `Chapter ${ref.chapter} has ${ref.maxVerse} verses (1–${ref.maxVerse}). Try asking for a verse like "${ref.chapter}.1" or "${ref.chapter}.${Math.min(7, ref.maxVerse)}".`,
        });
        setIsTyping(false);
      }, 280);
      return;
    }

    if (ref?.type === "verse") {
      try {
        const data = await getVerse(ref.chapter, ref.verse);
        if (!mountedRef.current || requestIdRef.current !== reqId) return;
        const translation = pickTranslation(data, language);
        const text = translation?.description
          ? `${translation.description}`
          : "I found this verse, though its translation isn't available right now.";
        appendMessage(targetChatId, {
          role: "bot",
          text,
          verse: `Bhagavad Gita ${ref.chapter}.${ref.verse}`,
          route: `/chapter/${ref.chapter}/verse/${ref.verse}`,
        });
        setIsTyping(false);
        return;
      } catch {
        if (!mountedRef.current || requestIdRef.current !== reqId) return;
        // Fall through to local wisdom engine if the API is unreachable.
      }
    }

    if (ref?.type === "chapter") {
      try {
        const data = await getChapter(ref.chapter);
        if (!mountedRef.current || requestIdRef.current !== reqId) return;
        const title = pickChapterTitle(data, language);
        const summary = pickChapterSummary(data, language);
        const count = data?.verses_count ? ` (${data.verses_count} verses)` : "";
        appendMessage(targetChatId, {
          role: "bot",
          text: `Chapter ${ref.chapter}${title ? `: ${title}` : ""}${count}\n\n${summary || "Open the chapter page to explore all its verses."}`,
          verse: `Bhagavad Gita Chapter ${ref.chapter}`,
          route: `/chapter/${ref.chapter}`,
        });
        setIsTyping(false);
        return;
      } catch {
        if (!mountedRef.current || requestIdRef.current !== reqId) return;
        // Fall through to local wisdom engine if the API is unreachable.
      }
    }

    timerRef.current = setTimeout(() => {
      if (!mountedRef.current) return;
      const { verse, route, reply } = getGitaReply(trimmed);
      appendMessage(targetChatId, { role: "bot", text: reply, verse, route });
      setIsTyping(false);
    }, 320 + Math.random() * 240);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    askQuestion(input);
  };

  return (
    <div className="gitagpt-shell">
      {/* ---------- Left Sidebar ---------- */}
      <aside className="gitagpt-sidebar">
        <button type="button" className="gitagpt-sidebar__new" onClick={startNewChat}>
          <span aria-hidden="true">+</span> New Chat
        </button>

        <div className="gitagpt-sidebar__section-label">Recent Chats</div>

        <div className="gitagpt-sidebar__history">
          {chats.length === 0 ? (
            <p className="gitagpt-sidebar__empty">
              No recent chats yet. Ask a question to start!
            </p>
          ) : (
            chats.map((chat) => {
              const isActive = chat.id === activeChatId;
              return (
                <div
                  key={chat.id}
                  className={`gitagpt-sidebar__item-row ${isActive ? "is-active" : ""}`}
                >
                  <button
                    type="button"
                    className="gitagpt-sidebar__item"
                    onClick={() => openChat(chat.id)}
                    title={chat.title}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="14"
                      height="14"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      viewBox="0 0 24 24"
                      aria-hidden="true"
                      style={{ flexShrink: 0 }}
                    >
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                    <span className="gitagpt-sidebar__item-text">{chat.title}</span>
                  </button>
                  <button
                    type="button"
                    className="gitagpt-sidebar__delete"
                    onClick={(e) => deleteChat(e, chat.id)}
                    title="Delete chat"
                    aria-label={`Delete chat ${chat.title}`}
                  >
                    &times;
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="gitagpt-sidebar__promo">
          <img
            src="/images/MB0009_Entering-Dwaraka_WebHR-1.jpg"
            alt="Bhagavad Gita"
          />
          <div className="gitagpt-sidebar__promo-body">
            <p className="gitagpt-sidebar__promo-title">Bhagavad Gita in Hindi &amp; English</p>
            <p className="gitagpt-sidebar__promo-sub">With translations &amp; commentaries</p>
            <Link to="/chapter/1" className="gitagpt-sidebar__promo-link">
              Start Reading &rarr;
            </Link>
          </div>
        </div>

        <div className="gitagpt-sidebar__footer">
          <Link to="/">Home</Link>
          <Link to="/chapters">Chapters</Link>
          <Link to="/AboutGita">About</Link>
          <Link to="/Donate">Donate</Link>
        </div>
      </aside>

      {/* ---------- Main Chat Canvas ---------- */}
      <div className="gitagpt-main">
        <div className="gitagpt-header">
          <div className="d-flex align-items-center gap-3">
            <Link to="/" className="gitagpt-back-home">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
              Home
            </Link>
            <span className="gitagpt-header__divider" aria-hidden="true" />
            <h1 className="gitagpt-header__title">GitaGPT</h1>
          </div>

          <button
            type="button"
            className="gitagpt-header__new-mobile gita-btn-outline-primary py-1 px-3"
            style={{ fontSize: "0.82rem", borderWidth: "1px" }}
            onClick={startNewChat}
          >
            + New Chat
          </button>
        </div>

        {/* Scrollable area: Welcome OR Conversation thread */}
        <div ref={scrollRef} className="gitagpt-scroll">
          {!hasMessages ? (
            <div className="gitagpt-welcome">
              <img
                src="/images/Lord Krishna 10000.jpg"
                alt="Lord Krishna"
                className="gitagpt-arch"
              />
              <h2 className="gitagpt-welcome__title">
                Radhey Radhey! Welcome to GitaGPT
              </h2>
              <p className="gitagpt-welcome__subtitle">
                Ask me any question about life, dharma, karma, or look up any verse like &ldquo;2.47&rdquo; or &ldquo;chapter 6&rdquo;.
              </p>

              <div className="gitagpt-chips">
                {SUGGESTED_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    className="gitagpt-chip"
                    onClick={() => askQuestion(q)}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="gitagpt-thread">
              {messages.map((msg, i) => (
                <div
                  key={i}
                  className={`gitagpt-msg ${msg.role === "user" ? "gitagpt-msg--user" : ""}`}
                >
                  {msg.role === "bot" && (
                    <img
                      src="/images/Lord Krishna 10000.jpg"
                      alt="GitaGPT"
                      className="gitagpt-msg__avatar"
                    />
                  )}
                  <div
                    className={`gitagpt-msg__bubble ${
                      msg.role === "user"
                        ? "gitagpt-msg__bubble--user"
                        : "gitagpt-msg__bubble--bot"
                    }`}
                  >
                    <div>{msg.text}</div>
                    {msg.verse && (
                      <div className="gitagpt-msg__meta">
                        <span>&mdash; {msg.verse}</span>
                        {msg.route && (
                          <Link to={msg.route} className="gitagpt-msg__link">
                            Read full {msg.route.includes("/verse/") ? "verse" : "chapter"} &rarr;
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="gitagpt-msg">
                  <img
                    src="/images/Lord Krishna 10000.jpg"
                    alt="GitaGPT"
                    className="gitagpt-msg__avatar"
                  />
                  <div className="gitagpt-msg__bubble gitagpt-msg__bubble--typing">
                    GitaGPT is reflecting...
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Single persistent sticky composer — stays pinned to the bottom of the viewport */}
        <div className="gitagpt-composer-wrap">
          <div className="gitagpt-composer-inner">
            <form onSubmit={handleSubmit} className="gitagpt-composer">
              <input
                ref={inputRef}
                type="text"
                placeholder="Ask Krishna a question..."
                value={input}
                onChange={(e) => setInput(e.target.value)}
              />
              <button
                type="submit"
                className="gitagpt-send-btn"
                disabled={!input.trim() || isTyping}
                aria-label="Send message"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  viewBox="0 0 24 24"
                >
                  <path d="m5 12 7-7 7 7" />
                  <path d="M12 19V5" />
                </svg>
              </button>
            </form>
            <p className="gitagpt-disclaimer">
              AI can make mistakes. Verify responses and consult a guru for deeper understanding.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
