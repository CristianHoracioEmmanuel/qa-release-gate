import { createServer } from 'node:http';

const users = [];
const regress = process.argv.includes('--regression');

function json(response, status, data) {
  response.writeHead(status, { 'Content-Type': 'application/json' });
  response.end(JSON.stringify(data));
}

createServer(async (request, response) => {
  if (request.method === 'GET' && request.url === '/health') {
    return json(response, 200, { status: 'ok' });
  }
  if (request.method === 'GET' && request.url === '/users') {
    return json(response, 200, users);
  }
  if (request.method === 'POST' && request.url === '/users') {
    const chunks = [];
    for await (const chunk of request) chunks.push(chunk);
    let user;
    try {
      user = JSON.parse(Buffer.concat(chunks).toString('utf8'));
    } catch {
      return json(response, 400, { error: 'Invalid JSON' });
    }
    users.push(user);
    return json(response, 201, regress ? { name: user.name } : user);
  }
  json(response, 404, { error: 'Not found' });
}).listen(5248, '127.0.0.1');
