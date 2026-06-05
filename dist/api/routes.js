"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const path_1 = __importDefault(require("path"));
const connection_1 = require("../core/connection");
const app = (0, express_1.default)();
const port = 3000;
const connector = new connection_1.KyroConnector();
app.use(express_1.default.json());
app.use(express_1.default.static(path_1.default.join(process.cwd(), 'src/public')));
app.get('/api/session/:userId', async (req, res) => {
    try {
        const userId = req.params.userId;
        const session = await connector.getActiveSession(userId);
        if (session.status === 'ERROR') {
            return res.status(404).json({ error: 'Workspace not found for this user' });
        }
        return res.json(session);
    }
    catch (error) {
        return res.status(500).json({ error: 'Internal server error' });
    }
});
app.listen(port, () => {
    console.log(`Kyro Mobile Portal listening at http://localhost:${port}`);
});
