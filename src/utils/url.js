// Astro 的 BASE_URL 不保證帶結尾斜線（目前版本為 '/eduoneMisSystem'）
const rawBase = import.meta.env.BASE_URL;

/** 站台 base 路徑，保證以斜線結尾，例如 '/eduoneMisSystem/' */
export const base = rawBase.endsWith('/') ? rawBase : `${rawBase}/`;

/** 將站內路徑接上 base，例如 withBase('assistant.html') */
export function withBase(path) {
  return `${base}${String(path).replace(/^\//, '')}`;
}
