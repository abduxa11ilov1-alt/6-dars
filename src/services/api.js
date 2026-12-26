import { isTokenValid } from "../utils/security";

export const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "https://blogify-oquvchi.vercel.app"
).replace(/\/+$/, "");

export const TOKEN_STORAGE_KEY = "inkly_auth_token";

let onUnauthorizedCallback = null;

export function setUnauthorizedHandler(fn) {
  onUnauthorizedCallback = fn;
}

export function getStoredToken() {
  try {
    const token = localStorage.getItem(TOKEN_STORAGE_KEY);
    if (!token) return null;
    if (!isTokenValid(token)) {
      localStorage.removeItem(TOKEN_STORAGE_KEY);
      return null;
    }
    return token;
  } catch {
    return null;
  }
}

export class ApiError extends Error {
  constructor(message, status, data = null) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.data = data;
  }
}

async function request(endpoint, { method = "GET", body, auth = false, signal } = {}) {
  const headers = {};
  const token = getStoredToken();

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  } else if (auth) {
    if (onUnauthorizedCallback) onUnauthorizedCallback();
    throw new ApiError("Avval tizimga kiring.", 401);
  }

  if (body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);

  const forwardAbort = () => controller.abort();
  if (signal) {
    if (signal.aborted) {
      clearTimeout(timeoutId);
      throw new DOMException("Aborted", "AbortError");
    }
    signal.addEventListener("abort", forwardAbort, { once: true });
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      method,
      headers,
      body: body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    });

    let data = null;
    const contentType = response.headers.get("content-type") || "";
    if (contentType.includes("application/json")) {
      data = await response.json().catch(() => null);
    } else {
      const text = await response.text().catch(() => "");
      data = text ? { message: text } : null;
    }

    if (!response.ok) {
      const message =
        data?.message ||
        data?.error ||
        (response.status === 401
          ? "Sessiya tugagan. Qayta tizimga kiring."
          : response.status === 403
            ? "Bu amal uchun ruxsat yo'q."
            : response.status === 404
              ? "Ma'lumot topilmadi."
              : `Server xatoligi (${response.status})`);

      if (response.status === 401 && endpoint !== "/api/auth/login") {
        localStorage.removeItem(TOKEN_STORAGE_KEY);
        if (onUnauthorizedCallback) onUnauthorizedCallback();
      }

      throw new ApiError(message, response.status, data);
    }

    return data;
  } catch (err) {
    if (err.name === "AbortError") {
      if (signal?.aborted) throw err;
      throw new ApiError("Server javob bermadi. Internet aloqasini tekshiring.", 408);
    }
    if (err instanceof ApiError) throw err;
    throw new ApiError(
      "Tarmoq xatoligi. Internet aloqangizni yoki server holatini tekshiring.",
      0
    );
  } finally {
    clearTimeout(timeoutId);
    if (signal) signal.removeEventListener("abort", forwardAbort);
  }
}

export const api = {
  login(login, password) {
    return request("/api/auth/login", {
      method: "POST",
      body: { login: login.trim(), password },
    });
  },

  getPosts(params = {}, signal) {
    const qs = new URLSearchParams();
    if (params.search?.trim()) qs.set("search", params.search.trim());
    if (params.category && params.category !== "all" && params.category !== "All") {
      qs.set("category", params.category);
    }
    if (params.status && params.status !== "All") qs.set("status", params.status);
    if (params.page) qs.set("page", String(params.page));
    if (params.limit) qs.set("limit", String(params.limit));
    const query = qs.toString();
    return request(`/api/posts${query ? `?${query}` : ""}`, { signal });
  },

  getPostById(id, signal) {
    return request(`/api/posts/${encodeURIComponent(String(id))}`, { signal });
  },

  getCategories(signal) {
    return request("/api/categories", { signal });
  },

  getStats(signal) {
    return request("/api/stats", { auth: true, signal });
  },

  createPost(payload) {
    return request("/api/posts", {
      method: "POST",
      body: payload,
      auth: true,
    });
  },

  updatePost(id, payload) {
    return request(`/api/posts/${encodeURIComponent(String(id))}`, {
      method: "PUT",
      body: payload,
      auth: true,
    });
  },

  deletePost(id) {
    return request(`/api/posts/${encodeURIComponent(String(id))}`, {
      method: "DELETE",
      auth: true,
    });
  },
};
