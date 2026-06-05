import { KyroConnector } from '../src/core/connection';

describe('KyroConnector Tests', () => {
    let connector: KyroConnector;

    beforeEach(() => {
        connector = new KyroConnector();
    });

    test('Should return available session with correct streaming URL for valid user', async () => {
        const session = await connector.getActiveSession('user-001');
        expect(session.status).toBe('AVAILABLE');
        expect(session.workspaceId).toBe('ws-kyro-99x1');
        expect(session.streamingUrl).toContain('mobile=true');
    });

    test('Should return error status for invalid user id', async () => {
        const session = await connector.getActiveSession('invalid-user');
        expect(session.status).toBe('ERROR');
        expect(session.streamingUrl).toBeUndefined();
    });
});