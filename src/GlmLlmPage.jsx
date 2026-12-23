import { useEffect, useRef, useState } from "react";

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

const SESSION_KEY = "glmllm_session_v2";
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

function LiveTelemetryGraph() {
  const [series, setSeries] = useState(() =>
    Array.from({ length: 24 }, (_, i) => ({
      t: i,
      voltage: 1.18 + Math.sin(i * 0.4) * 0.06,
      gpu: 62 + Math.sin(i * 0.35) * 14,
      cpu: 44 + Math.cos(i * 0.3) * 12,
      temp: 71 + Math.sin(i * 0.25) * 8,
    }))
  );

  useEffect(() => {
    const id = window.setInterval(() => {
      setSeries((prev) => {
        const last = prev[prev.length - 1];
        const next = {
          t: last.t + 1,
          voltage: +(1.16 + Math.random() * 0.12).toFixed(2),
          gpu: Math.round(55 + Math.random() * 35),
          cpu: Math.round(35 + Math.random() * 35),
          temp: Math.round(68 + Math.random() * 20),
        };
        return [...prev.slice(1), next];
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const latest = series[series.length - 1];
  const toPath = (key, min, max) =>
    series
      .map((pt, i) => {
        const x = (i / (series.length - 1)) * 560;
        const norm = Math.max(0, Math.min(1, (pt[key] - min) / (max - min)));
        const y = 150 - norm * 130;
        return `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`;
      })
      .join(" ");

  return (
    <div className="border border-[#3f3f46] bg-[#111213] p-4 font-mono">
      <div className="mb-3 flex items-center justify-between bg-[#e5e5e5] px-2.5 py-1 text-xs font-bold text-[#111213]">
        <span>系统实时遥测 · LIVE SYSTEM TELEMETRY</span>
        <span>1000ms</span>
      </div>

      <div className="mb-4 grid grid-cols-4 gap-2 text-xs">
        <div className="border border-[#3f3f46] bg-[#141517] p-2.5">
          <div className="text-[#a1a1aa]">电压 · VOLTAGE</div>
          <div className="mt-1 text-lg font-bold text-[#38bdf8]">{latest.voltage} V</div>
        </div>
        <div className="border border-[#3f3f46] bg-[#141517] p-2.5">
          <div className="text-[#a1a1aa]">GPU 使用率</div>
          <div className="mt-1 text-lg font-bold text-[#22c55e]">{latest.gpu}%</div>
        </div>
        <div className="border border-[#3f3f46] bg-[#141517] p-2.5">
          <div className="text-[#a1a1aa]">CPU 使用率</div>
          <div className="mt-1 text-lg font-bold text-[#facc15]">{latest.cpu}%</div>
        </div>
        <div className="border border-[#ef4444]/60 bg-[#1f1215] p-2.5">
          <div className="text-[#fca5a5]">核心温度 · HEAT</div>
          <div className="mt-1 text-lg font-bold text-[#ef4444]">{latest.temp}°C</div>
        </div>
      </div>

      <div className="border border-[#3f3f46] bg-[#0b0c0e] p-2">
        <svg viewBox="0 0 560 160" className="h-44 w-full">
          {[32, 64, 96, 128].map((y) => (
            <line key={y} x1="0" y1={y} x2="560" y2={y} stroke="#27272a" strokeDasharray="3 3" />
          ))}
          <path d={toPath("voltage", 1.0, 1.4)} fill="none" stroke="#38bdf8" strokeWidth="2" />
          <path d={toPath("gpu", 0, 100)} fill="none" stroke="#22c55e" strokeWidth="2" />
          <path d={toPath("cpu", 0, 100)} fill="none" stroke="#facc15" strokeWidth="2" />
          <path d={toPath("temp", 40, 100)} fill="none" stroke="#ef4444" strokeWidth="2.5" />
        </svg>
      </div>
    </div>
  );
}

function ApiWorkspace() {
  const [keyName, setKeyName] = useState("glmllm-prod-key");
  const [keys, setKeys] = useState([
    { name: "glmllm-core-v1", token: "sk-glm-98a4f2...c31e", created: "2026-12-23" },
  ]);

  const createKey = (e) => {
    e.preventDefault();
    if (!keyName.trim()) return;
    const rand = Math.random().toString(36).slice(2, 10);
    setKeys((prev) => [
      { name: keyName.trim(), token: `sk-glm-${rand}...9f2a`, created: "刚刚" },
      ...prev,
    ]);
    setKeyName("");
  };

  const steps = [
    { n: 1, title: "请求密钥", sub: "创建 API 令牌" },
    { n: 2, title: "终端配置", sub: "设置环境变量" },
    { n: 3, title: "复制令牌", sub: "安全保存密钥" },
    { n: 4, title: "接入代码", sub: "粘贴至服务端" },
    { n: 5, title: "实时调用", sub: "低延迟推理" },
  ];

  return (
    <div className="grid h-full grid-cols-1 gap-4 overflow-y-auto p-4 font-mono lg:grid-cols-12">
      {/* Left: 5-step flow + API Key Creator */}
      <div className="space-y-4 lg:col-span-7">
        <div className="border border-[#3f3f46] bg-[#111213] p-4">
          <div className="mb-4 bg-[#e5e5e5] px-2.5 py-1 text-xs font-bold text-[#111213]">
            API 接入流程 · API INTEGRATION FLOW
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            {steps.map((st, idx) => (
              <div key={st.n} className="flex items-center gap-2">
                <div className="relative flex w-24 flex-col items-center border border-[#3f3f46] bg-[#0b0c0e] px-2 py-3 text-center">
                  <span className="mb-2 flex h-6 w-6 items-center justify-center rounded-full bg-[#ef4444] text-xs font-bold text-white">
                    {st.n}
                  </span>
                  <div className="text-xs font-bold text-white">{st.title}</div>
                  <div className="mt-0.5 text-[10px] text-[#a1a1aa]">{st.sub}</div>
                </div>
                {idx < steps.length - 1 && (
                  <span className="text-xs font-bold text-[#ef4444]">--&gt;</span>
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="border border-[#3f3f46] bg-[#111213] p-4">
          <div className="mb-3 bg-[#e5e5e5] px-2.5 py-1 text-xs font-bold text-[#111213]">
            创建 API 密钥 · CREATE API KEY
          </div>
          <form onSubmit={createKey} className="flex gap-2">
            <input
              type="text"
              value={keyName}
              onChange={(e) => setKeyName(e.target.value)}
              placeholder="输入密钥名称..."
              className="flex-1 border border-[#52525b] bg-[#1c1d20] px-3 py-2 text-xs text-white outline-none focus:border-[#e5e5e5]"
            />
            <button
              type="submit"
              className="border border-[#52525b] bg-[#e5e5e5] px-4 py-2 text-xs font-bold text-[#111213] hover:bg-white"
            >
              生成密钥 ♠
            </button>
          </form>

          <div className="mt-4 space-y-2">
            {keys.map((k, i) => (
              <div
                key={i}
                className="flex items-center justify-between border border-[#3f3f46] bg-[#141517] px-3 py-2 text-xs"
              >
                <div>
                  <div className="font-bold text-white">{k.name}</div>
                  <div className="text-[#22c55e]">{k.token}</div>
                </div>
                <span className="text-[11px] text-[#a1a1aa]">{k.created}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right: Transformer System Design Diagram */}
      <div className="border border-[#3f3f46] bg-[#111213] p-4 lg:col-span-5">
        <div className="mb-4 bg-[#e5e5e5] px-2.5 py-1 text-xs font-bold text-[#111213]">
          API 系统架构 · SYSTEM DESIGN
        </div>
        <div className="flex flex-col items-center gap-2 text-[11px]">
          <div className="border border-emerald-500/60 bg-emerald-950/50 px-4 py-1.5 text-emerald-300">
            Output Probabilities
          </div>
          <span className="text-[#71717a]">↑</span>
          <div className="border border-emerald-500/40 bg-emerald-900/30 px-6 py-1 text-emerald-200">
            Softmax
          </div>
          <span className="text-[#71717a]">↑</span>
          <div className="border border-indigo-400/40 bg-indigo-950/40 px-6 py-1 text-indigo-200">
            Linear
          </div>
          <span className="text-[#71717a]">↑</span>

          <div className="grid w-full grid-cols-2 gap-3 pt-1">
            {/* Encoder */}
            <div className="flex flex-col items-center gap-1.5 border border-[#52525b] bg-[#141517] p-2.5">
              <div className="text-[10px] text-[#a1a1aa]">Encoder (N×)</div>
              <div className="w-full border border-yellow-500/40 bg-yellow-950/30 py-1 text-center text-yellow-200">
                Add &amp; Norm
              </div>
              <div className="w-full border border-sky-500/40 bg-sky-950/40 py-1.5 text-center text-sky-200">
                Feed Forward
              </div>
              <div className="w-full border border-yellow-500/40 bg-yellow-950/30 py-1 text-center text-yellow-200">
                Add &amp; Norm
              </div>
              <div className="w-full border border-orange-500/40 bg-orange-950/40 py-1.5 text-center text-orange-200">
                Multi-Head Attention
              </div>
              <div className="mt-1 w-full border border-rose-400/40 bg-rose-950/40 py-1 text-center text-rose-200">
                Input Embedding
              </div>
            </div>

            {/* Decoder */}
            <div className="flex flex-col items-center gap-1.5 border border-[#52525b] bg-[#141517] p-2.5">
              <div className="text-[10px] text-[#a1a1aa]">Decoder (N×)</div>
              <div className="w-full border border-yellow-500/40 bg-yellow-950/30 py-1 text-center text-yellow-200">
                Add &amp; Norm
              </div>
              <div className="w-full border border-sky-500/40 bg-sky-950/40 py-1.5 text-center text-sky-200">
                Feed Forward
              </div>
              <div className="w-full border border-orange-500/40 bg-orange-950/40 py-1.5 text-center text-orange-200">
                Multi-Head Attention
              </div>
              <div className="w-full border border-orange-500/40 bg-orange-950/40 py-1.5 text-center text-orange-200">
                Masked Attention
              </div>
              <div className="mt-1 w-full border border-rose-400/40 bg-rose-950/40 py-1 text-center text-rose-200">
                Output Embedding
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function GlmLlmPage() {
  const initialSession = readSession();
  const [step, setStep] = useState(initialSession ? "welcome" : "user");
  const [selectedUser, setSelectedUser] = useState(initialSession?.user ?? "");
  const [userError, setUserError] = useState("");
  const [typed, setTyped] = useState("");
  const [matches, setMatches] = useState({});
  const [pwError, setPwError] = useState("");
  const [loading, setLoading] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [activeTab, setActiveTab] = useState("chat");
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
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: `已收到指令：「${trimmed}」。系统已完成分析。`,
        },
      ]);
      setAiThinking(false);
    }, 800);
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
    rec.start();
  };

  if (step === "welcome") {
    const navItems = [
      { id: "chat", icon: "✦", label: "新对话", suffix: "" },
      { id: "api", icon: "⚡", label: "API 密钥", suffix: "♠" },
      { id: "history", icon: "◷", label: "历史记录", suffix: "" },
      { id: "settings", icon: "⚙", label: "系统设置", suffix: "" },
    ];

    return (
      <div className="flex h-screen w-screen overflow-hidden bg-[#090a0b] text-neutral-100">
        {/* Left Sidebar */}
        <aside
          className={`flex flex-col border-r border-[#3f3f46] bg-[#111213] font-mono transition-all duration-300 ${
            sidebarOpen ? "w-60" : "w-16"
          }`}
        >
          <div className="flex h-14 items-center justify-between border-b border-[#3f3f46] px-4">
            {sidebarOpen && (
              <span className="text-sm font-bold tracking-wider text-white">
                GLMLLM
              </span>
            )}
            <button
              type="button"
              onClick={() => setSidebarOpen((v) => !v)}
              aria-label="Toggle sidebar"
              className="flex h-8 w-8 flex-col items-center justify-center gap-1.5 hover:bg-white/10"
            >
              <span className="block h-0.5 w-4 bg-neutral-200" />
              <span className="block h-0.5 w-4 bg-neutral-200" />
              <span className="block h-0.5 w-4 bg-neutral-200" />
            </button>
          </div>

          <nav className="flex-1 space-y-1 p-2">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex w-full items-center justify-between px-3 py-2.5 text-sm transition ${
                    active
                      ? "border border-[#a1a1aa] bg-[#1c1d20] text-white"
                      : "text-neutral-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <span className="flex items-center gap-3 truncate">
                    <span className="text-base">{item.icon}</span>
                    {sidebarOpen && <span className="truncate">{item.label}</span>}
                  </span>
                  {sidebarOpen && item.suffix ? (
                    <span className="text-base text-white">{item.suffix}</span>
                  ) : null}
                </button>
              );
            })}
          </nav>

          <div className="border-t border-[#3f3f46] p-2">
            <button
              type="button"
              onClick={handleExit}
              className="flex w-full items-center gap-3 px-3 py-2.5 text-sm text-neutral-400 transition hover:bg-white/10 hover:text-white"
            >
              <span>⎋</span>
              {sidebarOpen && <span>锁定退出</span>}
            </button>
          </div>
        </aside>

        {/* Center Main Content */}
        <main className="flex-1 overflow-y-auto bg-[#0b0c0e] p-4">
          {activeTab === "chat" && (
            <div className="space-y-4">
              <LiveTelemetryGraph />
            </div>
          )}
          {activeTab === "api" && <ApiWorkspace />}
          {activeTab === "history" && (
            <div className="border border-[#3f3f46] bg-[#111213] p-4 font-mono">
              <div className="mb-3 bg-[#e5e5e5] px-2.5 py-1 text-xs font-bold text-[#111213]">
                历史记录 · SESSION HISTORY
              </div>
              <div className="space-y-2 text-xs text-[#a1a1aa]">
                {messages.map((m, i) => (
                  <div key={i} className="border border-[#3f3f46] bg-[#141517] p-2.5">
                    <span className="font-bold text-white">[{m.role}]</span> {m.text}
                  </div>
                ))}
              </div>
            </div>
          )}
          {activeTab === "settings" && (
            <div className="border border-[#3f3f46] bg-[#111213] p-4 font-mono">
              <div className="mb-3 bg-[#e5e5e5] px-2.5 py-1 text-xs font-bold text-[#111213]">
                系统设置 · SYSTEM SETTINGS
              </div>
              <div className="space-y-2 text-xs text-[#d4d4d4]">
                <div>&gt; 当前用户：贾什万特 (Jashwanth)</div>
                <div>&gt; 会话有效期：30 分钟</div>
                <div>&gt; 后端节点：已连接</div>
              </div>
            </div>
          )}
        </main>

        {/* Right: Chat Interface */}
        <section className="flex w-96 flex-col border-l border-[#3f3f46] bg-[#0d0d11]">
          <div className="flex h-14 items-center justify-between border-b border-[#3f3f46] px-4 font-mono">
            <span className="text-sm font-semibold text-white">AI 终端助手</span>
            <span className="text-xs text-emerald-400">● 在线</span>
          </div>

          <div className="flex-1 space-y-3 overflow-y-auto p-4 font-mono">
            {messages.map((m, idx) => (
              <div
                key={idx}
                className={`max-w-[85%] border px-3.5 py-2.5 text-xs leading-relaxed ${
                  m.role === "user"
                    ? "ml-auto border-[#a1a1aa] bg-[#1c1d20] text-white"
                    : "mr-auto border-[#3f3f46] bg-[#141517] text-neutral-200"
                }`}
              >
                {m.text}
              </div>
            ))}
            {aiThinking && (
              <div className="mr-auto border border-[#3f3f46] bg-[#141517] px-3.5 py-2 text-xs text-neutral-400">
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
        <div style={s.titleBar}>
          <div style={s.titleBarText}>密码匹配 · Password matching</div>
          <button type="button" onClick={handleExit} style={s.exitBtn}>
            Exit <span style={{ marginLeft: 6 }}>×</span>
          </button>
        </div>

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
};
