import http from 'node:http';
import { randomUUID } from 'node:crypto';
import { json } from './middlewares/json.js';
import { Database } from './database.js';
import { error } from 'node:console';
import { create } from 'node:domain';

const database = new Database();

const server = http.createServer(async (request, response) => {
    const { method, url } = request;

    await json(request, response);

    if (method === 'GET' && url === '/tasks') {
        const tasks = database.select('tasks', {});
        return response.end(JSON.stringify(tasks));
    }
    if (method === 'POST' && url === '/tasks') {
        const { title, description } = request.body ?? {};
        if (!title || !description) {
            response.writeHead(400).end(JSON.stringify({ error: 'Campos obrigatórios faltando' }));
            return;
        }
        const task = {
            id: randomUUID(),
            title,
            description,
            created_at: new Date(),
        };
        database.select('tasks', task);
        return response.writeHead(201).end();
    }

    return response.writeHead(404).end();
});
server.listen(3333, () => console.log('FastTask rodando em http://localhost:3333'));
