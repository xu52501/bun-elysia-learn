import { app } from './app.js';

const port = 3000;

app.listen(port);

console.log(`Elysia is running at http://${app.server?.hostname}:${app.server?.port}`);
