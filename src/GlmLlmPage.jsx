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

export default function GlmLlmPage() {
  const [step, setStep] = useState("user"); // "user" | "password" | "welcome"
  const [selectedUser, setSelectedUser] = useState("");
  const [userError, setUserError] = useState("");
  const [typed, setTyped] = useState("");
  const [matches, setMatches] = useState({});
  const [pwError, setPwError] = useState("");
  const [loading, setLoading] = useState(false);
  const inputRef = useRef(null);

  useEffect(() => {
    if (step === "password") {
      inputRef.current?.focus();
    }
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

          {step === "welcome" && (
            <>
              <p style={s.lead}>欢迎回来，贾什万特！</p>
              <p style={s.termLine}>&gt; 身份验证已通过 (Authentication successful)</p>
              <p style={s.termLine}>&gt; 欢迎来到 GLMLLM 终端控制面板。</p>

              <div style={s.innerBox}>
                <div style={s.innerHeader}>欢迎 · Welcome</div>
                <div style={{ ...s.innerContent, padding: "28px 20px" }}>
                  <div style={s.welcomeTitle}>欢迎进入系统 · WELCOME</div>
                  <div style={s.welcomeSub}>用户：贾什万特 (Jashwanth)</div>
                </div>
              </div>

              <p style={s.hint}>
                <button
                  type="button"
                  onClick={() => (window.location.href = "/")}
                  style={s.homeBtn}
                >
                  返回首页 · Return Home
                </button>
              </p>
            </>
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
