/**
 * Get the API base URL based on environment
 * Codespaces: https://{CODESPACE_NAME}-8000.app.github.dev
 * Localhost: http://localhost:8000
 */
export const getApiBaseUrl = (): string => {
  if (process.env.CODESPACE_NAME) {
    const domain = process.env.GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN || "app.github.dev";
    return `https://${process.env.CODESPACE_NAME}-8000.${domain}`;
  }
  // Fallback to localhost for local development
  const port = process.env.PORT || 8000;
  return `http://localhost:${port}`;
};
