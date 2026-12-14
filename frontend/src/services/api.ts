const base = (import.meta.env.VITE_API_URL || "/api").replace(/\/$/, "");

export async function request(path: string, init?: RequestInit) {
  let response: Response;
  try {
    response = await fetch(base + path, init);
  } catch {
    throw new Error("No se pudo conectar. Comprueba FastAPI (8000) y Vite (8443).");
  }
  if (!response.ok) {
    const detail = (await response.json().catch(() => null))?.detail;
    throw new Error(typeof detail === "string" ? detail : "Error de API " + response.status);
  }
  return response;
}
export async function apiRequest<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await request(path, init);
  if (!response.headers.get("content-type")?.includes("application/json"))
    throw new Error("Respuesta inesperada. Revisa la URL de la API.");
  return response.json();
}
