function sendJson(res, status, data, headers = {}) {
    res.writeHead(status, {
        'Content-Type': 'application/json; charset=utf-8',
        ...headers
    });

    res.end(status === 204 ? undefined : JSON.stringify(data));
}

async function parseBody(req) {
    let body = '';

    for await (const chunk of req) {
        body += chunk;
    }

    const data = JSON.parse(body);

    if (!data || typeof data !== 'object' || Array.isArray(data)) {
        throw new Error('Invalid JSON object');
    }

    return data;
}

function sendError(res, status, message, details) {
    const error = { status, message };

    if (details) {
        error.details = details;
    }

    sendJson(res, status, { error });
}

module.exports = { sendJson, parseBody, sendError };