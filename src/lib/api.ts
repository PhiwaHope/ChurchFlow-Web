const API_PORT = "5137";
export const BASE_URL = `http://localhost:${API_PORT}/api`;
export const FILE_BASE_URL = `http://localhost:${API_PORT}`;

// Turns "/uploads/abc.jpg" into "http://localhost:5137/uploads/abc.jpg"
export function fileUrl(path: string) {
  return path.startsWith("http") ? path : `${FILE_BASE_URL}${path}`;
}