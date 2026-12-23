import { useEffect, useRef, useState } from "react";
import { GLASS_CUBE_PALETTES, GlassCube } from "@/components/ui/glass-cube";
import GlyphMoundVoiceInput from "@/components/ui/glyph-mound-voice-input";
import MorphOrb from "@/components/ui/ai-thiking-orb-and-input";

const USERS = [
  { id: "rohan", label: "罗汉", en: "Rohan" },
  { id: "segun", label: "塞贡", en: "Segun" },
  { id: "jashwanth", label: "贾什万特", en: "Jashwanth" },
];

const PASSWORD_LENGTH = 11;

const CHAR_TO_ZH = {
  A: "安",
  n: "努",
  u: "帕",
  p: "玛",
  a: "阿",
  m: "姆",
  "@": "艾",
  "1": "壹",
  "2": "贰",
  "3": "叁",
};

const FALLBACK_ZH = ["密", "码", "锁", "定", "中", "文", "字", "符", "号", "验", "证", "通", "过"];

function toChineseChar(ch, idx) {
  if (!ch) return "零";
  if (CHAR_TO_ZH[ch]) return CHAR_TO_ZH[ch];
  const code = ch.charCodeAt(0) + idx;
  return FALLBACK_ZH[code % FALLBACK_ZH.length];
}

const SESSION_KEY = "glmllm_session";
const SESSION_TTL_MS = 30 * 60 * 1000;

function readSession() {
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.expiresAt > Date.now()) return parsed;
    localStorage.removeItem(SESSION_KEY);
  } catch {}
  return null;
}

export default function GlmLlmPage() {
  const initialSession = readSession();
  const [step, setStep] = useState(initialSession ? "welcome" : "user"); // "user" | "password" | "welcome"
  const [selectedUser, setSelectedUser] = useState(initialSession?.user ?? "");
  const [userError, setUserError] = useState("");
  const [typed, setTyped] = useState("");
  const [matches, setMatches] = useState({});
  const [pwError, setPwError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [cubePalette, setCubePalette] = useState("blue");
  const [cubeGlow, setCubeGlow] = useState(1.9);
  const [chatInput, setChatInput] = useState("");
  const [micActive, setMicActive] = useState(false);
  const recognitionRef = useRef(null);
  const [messages, setMessages] = useState([
    { role: "assistant", text: "欢迎回来，贾什万特。GLMLLM 核心已就绪，请随时提问。" },
  ]);
  const [aiThinking, setAiThinking] = useState(false);
  const inputRef = useRef(null);

  const sendChatMessage = (text) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setMessages((prev) => [...prev, { role: "user", text: trimmed }]);
    setChatInput("");
    setAiThinking(true);
    setCubePalette("aurora");
    setCubeGlow(2.8);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: `已收到指令：「${trimmed}」。立方体已同步响应并完成分析。`,
        },
      ]);
      setAiThinking(false);
      setCubePalette("violet");
      setCubeGlow(2.1);
    }, 1100);
  };

  useEffect(() => {
    if (step === "password") {
      inputRef.current?.focus();
    }
    if (step !== "welcome") return;
    const session = readSession();
    const remaining = session ? Math.max(0, session.expiresAt - Date.now()) : SESSION_TTL_MS;
    const id = window.setTimeout(() => {
      localStorage.removeItem(SESSION_KEY);
      setStep("user");
      setSelectedUser("");
      setTyped("");
    }, remaining);
    return () => window.clearTimeout(id);
  }, [step]);

  const handleUserChange = (e) => {
    const val = e.target.value;
    setSelectedUser(val);
    setUserError("");
    if (val === "jashwanth") {
      setStep("password");
      setTyped("");
      setPwError("");
    } else if (val) {
      setUserError("> 权限不足：请选择正确的用户 (Access denied)");
    }
  };

  const handlePasswordChange = async (e) => {
    const val = e.target.value.slice(0, PASSWORD_LENGTH);
    const prevLen = typed.length;
    setTyped(val);
    setPwError("");

    if (val.length > prevLen) {
      const idx = val.length - 1;
      const char = val[idx];
      try {
        const res = await fetch("/api/glmllm/check-char", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ index: idx, char }),
        });
        const data = await res.json();
        setMatches((m) => ({ ...m, [idx]: Boolean(data.match) }));
      } catch {
        setMatches((m) => ({ ...m, [idx]: false }));
      }
    } else if (val.length < prevLen) {
      setMatches((m) => {
        const next = { ...m };
        for (let i = val.length; i < prevLen; i++) delete next[i];
        return next;
      });
    }
  };

  const handleSubmit = async (e) => {
    if (e) e.preventDefault();
    setLoading(true);
    setPwError("");
    try {
      const res = await fetch("/api/glmllm/verify", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ user: selectedUser, password: typed }),
      });
      const data = await res.json();
      if (res.ok && data.ok) {
        localStorage.setItem(
          SESSION_KEY,
          JSON.stringify({ user: selectedUser, expiresAt: Date.now() + SESSION_TTL_MS })
        );
        setStep("welcome");
      } else {
        setPwError("> 密码错误，请重新输入 (Invalid password)");
      }
    } catch {
      setPwError("> 服务器连接失败 (Server unreachable)");
    } finally {
      setLoading(false);
    }
  };

  const handleExit = () => {
    localStorage.removeItem(SESSION_KEY);
    if (step === "password" || step === "welcome") {
      setStep("user");
      setSelectedUser("");
      setTyped("");
      setPwError("");
      setUserError("");
    } else {
      window.location.href = "/";
    }
  };

  const toggleMic = () => {
    const SpeechRec = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRec) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "当前浏览器不支持语音识别，请使用 Chrome / Edge 或直接键盘输入。" },
      ]);
      return;
    }
    if (micActive && recognitionRef.current) {
      recognitionRef.current.stop();
      setMicActive(false);
      return;
    }
    const rec = new SpeechRec();
    rec.lang = "en-US";
    rec.interimResults = true;
    rec.continuous = false;
    rec.onresult = (event) => {
      let transcript = "";
      for (let i = 0; i < event.results.length; i++) {
        transcript += event.results[i][0].transcript;
      }
      setChatInput(transcript);
      if (event.results[event.results.length - 1]?.isFinal) {
        setMicActive(false);
        sendChatMessage(transcript);
      }
    };
    rec.onerror = () => setMicActive(false);
    rec.onend = () => setMicActive(false);
    recognitionRef.current = rec;
    setMicActive(true);
    setCubePalette("ocean");
    rec.start();
  };

  if (step === "welcome") {
    const palettes = Object.keys(GLASS_CUBE_PALETTES);
    return (
      <div className="flex h-screen w-screen overflow-hidden bg-[#0b0b0f] text-neutral-100">
        {/* Left Sidebar */}
        <aside
          className={`flex flex-col border-r border-white/10 bg-[#111116] transition-all duration-300 ${
            sidebarOpen ? "w-60" : "w-16"
          }`}
        >
          <div className="flex h-14 items-center justify-between border-b border-white/10 px-4">
            {sidebarOpen && (
              <span className="text-sm font-bold tracking-wider text-white">
                GLMLLM
              </span>
            )}
            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              aria-label="Toggle sidebar"
              className="flex h-8 w-8 flex-col items-center justify-center gap-1.5 rounded-md hover:bg-white/10"
            >
              <span className="block h-0.5 w-4 bg-neutral-200" />
              <span className="block h-0.5 w-4 bg-neutral-200" />
              <span className="block h-0.5 w-4 bg-neutral-200" />
            </button>
          </div>

          <nav className="flex-1 space-y-1 p-2">
            {[
              { icon: "✦", label: "New Chat", action: () => setMessages([{ role: "assistant", text: "新对话已开始。请指示。" }]) },
              { icon: "◈", label: "Cube Core", action: () => setCubePalette("blue") },
              { icon: "◷", label: "History", action: () => {} },
              { icon: "⚙", label: "Settings", action: () => {} },
            ].map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={item.action}
                className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-neutral-300 transition hover:bg-white/10 hover:text-white"
              >
                <span className="text-base">{item.icon}</span>
                {sidebarOpen && <span className="truncate">{item.label}</span>}
              </button>
            ))}
          </nav>

          <div className="border-t border-white/10 p-2">
            <button
              type="button"
              onClick={handleExit}
              className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm text-neutral-400 transition hover:bg-white/10 hover:text-white"
            >
              <span>⎋</span>
              {sidebarOpen && <span>Lock / Exit</span>}
            </button>
          </div>
        </aside>

        {/* Center: Reactive Glass Cube */}
        <main className="relative flex-1 bg-[#14131a]">
          <GlassCube
            palette={cubePalette}
            glow={cubeGlow}
            autoplay={true}
            theme="dark"
            wheelZoom={false}
          />
          <div className="pointer-events-none absolute left-5 top-4 rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs text-neutral-300 backdrop-blur">
            {aiThinking ? "● Thinking…" : "● Core Online · 贾什万特"}
          </div>
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 rounded-full border border-white/15 bg-black/60 px-3 py-1.5 backdrop-blur">
            {palettes.map((p) => (
              <button
                key={p}
                type="button"
                title={p}
                onClick={() => setCubePalette(p)}
                className={`h-4 w-4 rounded-full transition-transform ${
                  cubePalette === p ? "scale-125 ring-2 ring-white" : "opacity-75 hover:opacity-100"
                }`}
                style={{
                  background: `linear-gradient(0deg, ${GLASS_CUBE_PALETTES[p].light.join(", ")})`,
                }}
              />
            ))}
          </div>
        </main>

        {/* Right: Chat Interface */}
        <section className="flex w-96 flex-col border-l border-white/10 bg-[#0d0d11]">
          <div className="flex h-14 items-center justify-between border-b border-white/10 px-4">
            <span className="text-sm font-semibold text-white">AI Assistant</span>
            <span className="text-xs text-emerald-400">Live</span>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  m.role === "user"
                    ? "ml-auto bg-blue-600 text-white"
                    : "mr-auto bg-white/10 text-neutral-200"
                }`}
              >
                {m.text}
              </div>
            ))}
            {aiThinking && (
              <div className="mr-auto rounded-2xl bg-white/10 px-3.5 py-2 text-xs text-neutral-400">
                正在思考…
              </div>
            )}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              sendChatMessage(chatInput);
            }}
            className="border-t border-[#3f3f46] bg-[#111213] p-3 font-mono"
          >
            <div className="border border-[#a1a1aa] bg-[#141517] p-1.5">
              <div className="mb-2 bg-[#e5e5e5] px-2 py-0.5 text-[11px] font-bold tracking-wider text-[#111213]">
                指令输入 · COMMAND INPUT
              </div>
              <div className="flex items-center gap-2 px-1 py-1">
                <span className="text-sm font-bold text-[#22c55e]">&gt;</span>
                <input
                  type="text"
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder={micActive ? "正在语音输入 (Listening)…" : "输入指令或启用麦克风…"}
                  className="flex-1 bg-transparent text-xs text-[#f4f4f5] placeholder-[#71717a] outline-none"
                />
                <button
                  type="button"
                  onClick={toggleMic}
                  aria-label={micActive ? "Stop microphone" : "Start microphone"}
                  className={`border px-2 py-1 text-[11px] font-bold transition ${
                    micActive
                      ? "border-[#22c55e] bg-[#22c55e]/20 text-[#22c55e]"
                      : "border-[#52525b] bg-[#27272a] text-[#e5e5e5] hover:border-[#a1a1aa]"
                  }`}
                >
                  {micActive ? "MIC:ON" : "MIC"}
                </button>
                <button
                  type="submit"
                  disabled={!chatInput.trim()}
                  className="border border-[#52525b] bg-[#e5e5e5] px-2.5 py-1 text-[11px] font-bold text-[#111213] transition hover:bg-white disabled:opacity-40"
                >
                  ENTER ↵
                </button>
              </div>
            </div>
          </form>
        </section>
      </div>
    );
  }

  return (
    <div style={s.backdrop}>
      <div style={s.scanlines} />
      <div style={s.window}>
        {/* Title Bar */}
        <div style={s.titleBar}>
          <div style={s.titleBarText}>密码匹配 · Password matching</div>
          <button type="button" onClick={handleExit} style={s.exitBtn}>
            Exit <span style={{ marginLeft: 6 }}>×</span>
          </button>
        </div>

        {/* Body */}
        <div style={s.body}>
          {step === "user" && (
            <>
              <p style={s.lead}>请选择用户以解锁终端。</p>
              <p style={s.termLine}>&gt; 按顺序选择您的中文用户名。</p>
              <p style={s.termLine}>&gt; 仅授权用户可进入密码验证。</p>

              <div style={s.innerBox}>
                <div style={s.innerHeader}>选择用户 · User</div>
                <div style={s.innerContent}>
                  <select
                    value={selectedUser}
                    onChange={handleUserChange}
                    style={s.select}
                  >
                    <option value="">-- 请选择用户 --</option>
                    {USERS.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {userError ? <p style={s.error}>{userError}</p> : null}
              <p style={s.hint}>选择第 3 位用户以继续</p>
            </>
          )}

          {step === "password" && (
            <form onSubmit={handleSubmit}>
              <p style={s.lead}>请输入密码以解锁锁具。</p>
              <p style={s.termLine}>&gt; 当前用户：贾什万特 (Jashwanth)</p>
              <p style={s.termLine}>&gt; 绿色信号表示该位置字符匹配。</p>

              <div
                style={s.innerBox}
                onClick={() => inputRef.current?.focus()}
              >
                <div style={s.innerHeader}>密码 · Password</div>
                <div style={s.slotsRow}>
                  {Array.from({ length: PASSWORD_LENGTH }).map((_, i) => {
                    const ch = typed[i] || "";
                    const isCurrent = i === typed.length;
                    const isMatch = ch !== "" && Boolean(matches[i]);
                    return (
                      <div key={i} style={s.slotCol}>
                        <div style={s.signalDots}>
                          {isCurrent ? "□□□□" : "\u00A0"}
                        </div>
                        <div
                          style={{
                            ...s.slotBox,
                            borderColor: isCurrent ? "#e5e5e5" : "#404040",
                            color: ch ? "#f5f5f5" : "#525252",
                          }}
                        >
                          {ch ? toChineseChar(ch, i) : "零"}
                        </div>
                        <div
                          style={{
                            ...s.greenBar,
                            opacity: isMatch ? 1 : 0,
                          }}
                        />
                      </div>
                    );
                  })}
                </div>
                <input
                  ref={inputRef}
                  type="text"
                  value={typed}
                  onChange={handlePasswordChange}
                  autoFocus
                  autoComplete="off"
                  style={s.hiddenInput}
                />
              </div>

              {pwError ? <p style={s.error}>{pwError}</p> : null}
              <p style={s.hint}>
                Press <strong style={{ color: "#fff" }}>&apos;Enter&apos;</strong> to unlock
              </p>
            </form>
          )}

          {step === "welcome" && null}
        </div>
      </div>
    </div>
  );
}

const s = {
  backdrop: {
    minHeight: "100vh",
    backgroundColor: "#090a0b",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    fontFamily: "'JetBrains Mono', 'Fira Code', 'Courier New', monospace",
    color: "#d4d4d4",
    position: "relative",
    overflow: "hidden",
  },
  scanlines: {
    position: "fixed",
    inset: 0,
    pointerEvents: "none",
    background:
      "repeating-linear-gradient(to bottom, rgba(255,255,255,0.02) 0px, rgba(255,255,255,0.02) 1px, transparent 1px, transparent 3px)",
  },
  window: {
    width: "100%",
    maxWidth: 760,
    backgroundColor: "#111213",
    border: "2px solid #d4d4d4",
    boxShadow: "0 24px 80px rgba(0,0,0,0.85)",
    position: "relative",
    zIndex: 1,
  },
  titleBar: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "4px 6px",
    borderBottom: "1px solid #3f3f46",
    backgroundColor: "#18181b",
  },
  titleBarText: {
    flex: 1,
    backgroundColor: "#e5e5e5",
    color: "#111213",
    fontSize: 13,
    fontWeight: 700,
    padding: "4px 10px",
    marginRight: 6,
  },
  exitBtn: {
    backgroundColor: "#27272a",
    color: "#e5e5e5",
    border: "1px solid #52525b",
    fontSize: 13,
    padding: "4px 12px",
    cursor: "pointer",
    fontFamily: "inherit",
  },
  body: {
    padding: "28px 32px 34px",
  },
  lead: {
    fontSize: 14,
    color: "#e5e5e5",
    marginBottom: 14,
  },
  termLine: {
    fontSize: 13,
    color: "#a1a1aa",
    margin: "4px 0",
  },
  innerBox: {
    marginTop: 28,
    marginBottom: 20,
    border: "1px solid #a1a1aa",
    backgroundColor: "#141517",
    padding: 6,
    position: "relative",
  },
  innerHeader: {
    backgroundColor: "#e5e5e5",
    color: "#111213",
    textAlign: "center",
    fontSize: 13,
    fontWeight: 700,
    padding: "3px 8px",
  },
  innerContent: {
    padding: "24px 16px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
  },
  select: {
    width: "100%",
    maxWidth: 320,
    backgroundColor: "#1c1d20",
    color: "#f4f4f5",
    border: "1px solid #71717a",
    padding: "10px 14px",
    fontSize: 16,
    fontFamily: "inherit",
    outline: "none",
    cursor: "pointer",
  },
  slotsRow: {
    display: "flex",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 8,
    padding: "22px 10px 18px",
  },
  slotCol: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 5,
  },
  signalDots: {
    fontSize: 9,
    color: "#e5e5e5",
    letterSpacing: 1,
    height: 12,
  },
  slotBox: {
    width: 44,
    height: 54,
    backgroundColor: "#1c1d20",
    border: "1.5px solid #404040",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: 20,
    fontWeight: 700,
  },
  greenBar: {
    width: 18,
    height: 3,
    backgroundColor: "#22c55e",
    borderRadius: 1,
  },
  hiddenInput: {
    position: "absolute",
    opacity: 0,
    width: 1,
    height: 1,
    pointerEvents: "none",
  },
  error: {
    color: "#f87171",
    fontSize: 13,
    textAlign: "center",
    marginBottom: 10,
  },
  hint: {
    textAlign: "center",
    fontSize: 13,
    color: "#a1a1aa",
    marginTop: 8,
  },
  welcomeTitle: {
    fontSize: 20,
    fontWeight: 700,
    color: "#22c55e",
    marginBottom: 8,
  },
  welcomeSub: {
    fontSize: 14,
    color: "#d4d4d4",
  },
  homeBtn: {
    backgroundColor: "#27272a",
    color: "#e5e5e5",
    border: "1px solid #52525b",
    padding: "8px 16px",
    fontSize: 13,
    fontFamily: "inherit",
    cursor: "pointer",
  },
};
