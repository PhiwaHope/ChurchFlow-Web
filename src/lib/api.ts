const API_ROOT = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5137";

export const BASE_URL = `${API_ROOT}/api`;
export const FILE_BASE_URL = API_ROOT;

export function fileUrl(path: string) {
  return path.startsWith("http") ? path : `${FILE_BASE_URL}${path}`;
}