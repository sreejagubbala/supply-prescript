// Set VITE_API_BASE_URL in Netlify. Local dev falls back to localhost.
const RAW_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

// Remove a trailing slash so paths join cleanly.
export const API_ROOT = RAW_BASE_URL.replace(/\/+$/, '')

export const API_BASE_URL = `${API_ROOT}/api`
