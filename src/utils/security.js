import fallbackImg from "../images/image.jpg";

export function decodeJwt(token) {
  if (!token || typeof token !== "string") return null;
  const parts = token.split(".");
  if (parts.length !== 3) return null;
  try {
    const base64 = parts[1].replace(/-/g, "+").replace(/_/g, "/");
    const padded = base64 + "=".repeat((4 - (base64.length % 4)) % 4);
    const json = atob(padded);
    return JSON.parse(json);
  } catch {
    return null;
  }
}

export function isTokenValid(token) {
  const payload = decodeJwt(token);
  if (!payload) return false;
  if (typeof payload.exp === "number") {
    const nowSec = Math.floor(Date.now() / 1000);
    if (payload.exp <= nowSec) return false;
  }
  return true;
}

export function sanitizeImageUrl(url, fallback = fallbackImg) {
  if (!url || typeof url !== "string") return fallback;
  const trimmed = url.trim();
  if (!trimmed) return fallback;
  if (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    trimmed.startsWith("/") ||
    /^data:image\/(png|jpe?g|webp|gif);base64,/i.test(trimmed)
  ) {
    return trimmed;
  }
  return fallback;
}

export function isValidImageInput(url) {
  if (!url || typeof url !== "string" || !url.trim()) return true;
  const trimmed = url.trim();
  return (
    trimmed.startsWith("https://") ||
    trimmed.startsWith("http://") ||
    /^data:image\/(png|jpe?g|webp|gif);base64,/i.test(trimmed)
  );
}

export function formatDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return String(value);
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export function estimateReadTime(content = "") {
  const text = Array.isArray(content) ? content.join(" ") : String(content || "");
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 180));
}

export function parseContentBlocks(content = "") {
  const text = Array.isArray(content) ? content.join("\n\n") : String(content || "");
  return text
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      if (line.startsWith("### ")) {
        return { type: "h3", text: line.slice(4).trim() };
      }
      if (line.startsWith("## ")) {
        return { type: "h2", text: line.slice(3).trim() };
      }
      if (line.startsWith("# ")) {
        return { type: "h2", text: line.slice(2).trim() };
      }
      return { type: "p", text: line };
    });
}
