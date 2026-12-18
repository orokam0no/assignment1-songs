const h = require('./handlers');
const { sendJson, sendError } = require('./utils');

async function router(req, res) {
    const url = new URL(req.url, 'http://localhost');
    const path = url.pathname;
    const method = req.method;

    if (path === '/') {
        if (method === 'GET') {
            return sendJson(res, 200, {
                data: {
                    name: 'ASSYLKHAN YESSENBEK',
                    group: 'SE-2536',
                    variant: 7,
                    resource: 'Songs',
                    endpoints: [
                        'GET /',
                        'GET /api/songs',
                        'GET /api/songs/:id',
                        'POST /api/songs',
                        'PUT /api/songs/:id',
                        'PATCH /api/songs/:id',
                        'DELETE /api/songs/:id'
                    ]
                }
            });
        }

        res.setHeader('Allow', 'GET');
        return sendError(res, 405, 'Method not allowed');
    }

    if (path === '/api/songs') {
        if (method === 'GET') {
            return h.getSongs(req, res, url);
        }

        if (method === 'POST') {
            return h.createSong(req, res);
        }

        res.setHeader('Allow', 'GET, POST');
        return sendError(res, 405, 'Method not allowed');
    }

    const match = path.match(/^\/api\/songs\/([^/]+)$/);

    if (match) {
        const id = match[1];

        if (method === 'GET') {
            return h.getSong(req, res, id);
        }

        if (method === 'PUT') {
            return h.updateSong(req, res, id, false);
        }

        if (method === 'PATCH') {
            return h.updateSong(req, res, id, true);
        }

        if (method === 'DELETE') {
            return h.deleteSong(req, res, id);
        }

        res.setHeader('Allow', 'GET, PUT, PATCH, DELETE');
        return sendError(res, 405, 'Method not allowed');
    }

    sendError(res, 404, 'Route not found');
}

module.exports = router;