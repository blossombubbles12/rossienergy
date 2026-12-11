import { createServer } from 'node:http';
import { handleRequest } from './http-handler.mjs';

const port = Number(process.env.PORT ?? 3000);
const host = process.env.ROSSI_HOST || '127.0.0.1';
const server = createServer((request, response) => handleRequest(request, response));

server.listen(port, host, () => console.log('Rossi Energy listening on ' + host + ':' + server.address().port));
