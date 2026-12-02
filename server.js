import { createServer as createHttpServer } from 'node:http';
import { createReadStream, statSync } from 'node:fs';
import { extname, resolve, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { handleApiRequest } from './server/api.js';

const root = fileURLToPath(new URL('.', import.meta.url));
const port = Number(process.env.PORT || 5173);
const production = process.argv.includes('--production');

const mimeTypes = {
    '.css': 'text/css; charset=utf-8',
    '.html': 'text/html; charset=utf-8',
    '.ico': 'image/x-icon',
    '.jpg': 'image/jpeg',
    '.jpeg': 'image/jpeg',
    '.js': 'text/javascript; charset=utf-8',
    '.json': 'application/json; charset=utf-8',
    '.png': 'image/png',
    '.svg': 'image/svg+xml',
    '.webp': 'image/webp'
};

const httpServer = createHttpServer(async (request, response) => {
    if (request.url.startsWith('/api/')) {
        await handleApiRequest(request, response);
        return;
    }
    if (!production) {
        vite.middlewares(request, response);
        return;
    }

    const pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname);
    const requestedPath = resolve(root, 'dist', `.${pathname}`);
    const distRoot = resolve(root, 'dist') + sep;
    let filePath = requestedPath.startsWith(distRoot) ? requestedPath : resolve(root, 'dist', 'index.html');
    if (!requestedPath.startsWith(distRoot) || !statSync(requestedPath, { throwIfNoEntry: false })?.isFile()) {
        const sourceAssetPath = resolve(root, `.${pathname}`);
        if (sourceAssetPath.startsWith(root) && statSync(sourceAssetPath, { throwIfNoEntry: false })?.isFile()) {
            filePath = sourceAssetPath;
        } else if (!requestedPath.startsWith(distRoot)) {
            filePath = resolve(root, 'dist', 'index.html');
        }
    }
    try {
        const file = statSync(filePath).isFile() ? filePath : resolve(root, 'dist', 'index.html');
        response.writeHead(200, {
            'Content-Type': mimeTypes[extname(file)] || 'application/octet-stream',
            'Cache-Control': extname(file) === '.html' ? 'no-cache' : 'public, max-age=3600'
        });
        createReadStream(file).pipe(response);
    } catch {
        response.writeHead(404);
        response.end('Not found');
    }
});

let vite;
if (!production) {
    const { createServer } = await import('vite');
    vite = await createServer({
        server: {
            middlewareMode: true,
            hmr: { server: httpServer }
        },
        appType: 'mpa'
    });
}

httpServer.listen(port, '127.0.0.1', () => {
    console.log(`JD Bumble Fitness Gym ${production ? 'server' : 'development server'} running at http://127.0.0.1:${port}`);
});

for (const signal of ['SIGINT', 'SIGTERM']) {
    process.on(signal, async () => {
        await vite?.close();
        httpServer.close(() => process.exit(0));
    });
}