export function safeErrorMessage(e: any): string {
  if (!e) return "Unknown error occurred";
  
  // Handle specific error types
  if (e.code === "ENOENT") {
    return `File not found: ${e.path || e.filePath || "unknown path"}`;
  }
  
  if (e.code === "EACCES") {
    return `Permission denied: ${e.path || e.filePath || "unknown path"}`;
  }
  
  // Handle HTTP errors
  if (e.response?.status) {
    return `HTTP ${e.response.status}: ${e.response.statusText || "Request failed"}`;
  }
  
  // Handle validation errors
  if (e.issues && Array.isArray(e.issues)) {
    return `Validation error: ${e.issues.map((issue: any) => issue.message).join(", ")}`;
  }
  
  // Default error message
  const message = e.message || e.toString() || "Unknown error";
  return message.length > 200 ? message.slice(0, 200) + "..." : message;
}