"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.KyroConnector = void 0;
class KyroConnector {
    mockWorkspaceDb = {
        "user-001": "ws-kyro-99x1",
        "user-002": "ws-kyro-44b2"
    };
    async getActiveSession(userId) {
        const workspaceId = this.mockWorkspaceDb[userId];
        if (!workspaceId) {
            return { workspaceId: "UNKNOWN", status: 'ERROR' };
        }
        // Simulamos la verificación de estado en la infraestructura de AWS
        const isDeviceReady = true;
        if (isDeviceReady) {
            // Generamos una URL segura con un token efímero de sesión de streaming
            const secureToken = Math.random().toString(36).substring(2, 15);
            return {
                workspaceId,
                status: 'AVAILABLE',
                streamingUrl: `https://aws.amazon.com/workspaces/securebrowser/stream?id=${workspaceId}&token=${secureToken}&mobile=true`
            };
        }
        return { workspaceId, status: 'STOPPED' };
    }
}
exports.KyroConnector = KyroConnector;
