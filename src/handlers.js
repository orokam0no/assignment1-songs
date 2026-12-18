const { randomUUID } = require('crypto');
const { readAll, writeAll } = require('./storage');
const { validate } = require('./validate');
const { sendJson, sendError, parseBody } = require('./utils');

async function getSongs(req, res, url) {
    let songs = await readAll();
    const artist = url.searchParams.get('artist');

    if (artist !== null) {
        songs = songs.filter(song =>
            song.artist.toLowerCase() === artist.toLowerCase()
        );
    }

    sendJson(res, 200, {
        count: songs.length,
        data: songs
    });
}

async function getSong(req, res, id) {
    const songs = await readAll();
    const song = songs.find(s => s.id === id);

    if (!song) {
        return sendError(res, 404, 'Song not found');
    }

    sendJson(res, 200, { data: song });
}

async function createSong(req, res) {
    let body;

    try {
        body = await parseBody(req);
    } catch {
        return sendError(res, 400, 'Invalid JSON');
    }

    const { errors, clean } = validate(body);

    if (errors.length) {
        return sendError(res, 400, 'Validation failed', errors);
    }

    const now = new Date().toISOString();

    const song = {
        id: randomUUID(),
        ...clean,
        createdAt: now,
        updatedAt: now
    };

    const songs = await readAll();
    songs.push(song);
    await writeAll(songs);

    sendJson(res, 201, { data: song }, {
        Location: `/api/songs/${song.id}`
    });
}

async function updateSong(req, res, id, partial) {
    const songs = await readAll();
    const index = songs.findIndex(s => s.id === id);

    if (index === -1) {
        return sendError(res, 404, 'Song not found');
    }

    let body;

    try {
        body = await parseBody(req);
    } catch {
        return sendError(res, 400, 'Invalid JSON');
    }

    const { errors, clean } = validate(body, partial);

    if (errors.length) {
        return sendError(res, 400, 'Validation failed', errors);
    }

    const old = songs[index];

    const song = {
        ...(partial ? old : {}),
        ...clean,
        id: old.id,
        createdAt: old.createdAt,
        updatedAt: new Date().toISOString()
    };

    songs[index] = song;
    await writeAll(songs);

    sendJson(res, 200, { data: song });
}

async function deleteSong(req, res, id) {
    const songs = await readAll();
    const index = songs.findIndex(s => s.id === id);

    if (index === -1) {
        return sendError(res, 404, 'Song not found');
    }

    songs.splice(index, 1);
    await writeAll(songs);

    sendJson(res, 204);
}

module.exports = {
    getSongs,
    getSong,
    createSong,
    updateSong,
    deleteSong
};