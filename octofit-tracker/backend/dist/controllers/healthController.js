"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.getHealth = void 0;
const getHealth = (_req, res) => {
    const getApiBaseUrl = () => {
        if (process.env.CODESPACE_NAME) {
            // Running in GitHub Codespaces
            const domain = process.env.GITHUB_CODESPACES_PORT_FORWARDING_DOMAIN || "app.github.dev";
            return `https://${process.env.CODESPACE_NAME}-8000.${domain}`;
        }
        // Running locally or in other environments
        return `http://localhost:${process.env.PORT || 8000}`;
    };
    res.json({
        status: "ok",
        timestamp: new Date().toISOString(),
        apiBaseUrl: getApiBaseUrl(),
    });
};
exports.getHealth = getHealth;
