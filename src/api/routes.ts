import express, { Request, Response } from 'express';
import path from 'path';
import { KyroConnector } from '../core/connection';

const app = express();
const port = 3000;
const connector = new KyroConnector();

app.use(express.json());
app.use(express.static(path.join(process.cwd(), 'src/public')));
app.get('/api/session/:userId', async (req: Request, res: Response) => {
    try {
        const userId = req.params.userId;
        const session = await connector.getActiveSession(userId);
        
        if (session.status === 'ERROR') {
            return res.status(404).json({ error: 'Workspace not found for this user' });
        }
        
        return res.json(session);
    } catch (error) {
        return res.status(500).json({ error: 'Internal server error' });
    }
});

app.listen(port, () => {
    console.log(`Kyro Mobile Portal listening at http://localhost:${port}`);
});