export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }
  const target = process.env.GLMLLM_PASSWORD || "Anupama#321";
  const { index, char } = req.body || {};
  const match = typeof index === "number" && target[index] === char;
  return res.status(200).json({ match, length: target.length });
}
