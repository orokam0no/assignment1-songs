const http = require('http');
const router = require('./router');
const { sendError } = require('./utils');

const PORT = process.env.PORT || 3000;

const server = http.createServer(async (req, res) => {
    const start = Date.now();

    res.on('finish', () => {
        const time = Date.now() - start;

        console.log(
            `[${new Date().toISOString()}] ` +
            `${req.method} ${req.url} ` +
            `${res.statusCode} - ${time}ms`
        );
    });

    try {
        await router(req, res);
    } catch (err) {
        console.error(err);
        sendError(res, 500, 'Internal server error');
    }
});

server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});