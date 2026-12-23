export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  const target = process.env.GLMLLM_PASSWORD || "Anupama#321";
  const { user, password } = req.body || {};
  if (user === "jashwanth" && password === target) {
    return res.status(200).json({ ok: true, user: "贾什万特 (Jashwanth)" });
  }
  return res.status(401).json({ ok: false, error: "Invalid credentials" });
}
