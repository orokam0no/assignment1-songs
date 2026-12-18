const fs = require('fs/promises');
const path = require('path');

const file = path.join(__dirname, '../data/songs.json');

async function readAll() {
    try {
        const data = await fs.readFile(file, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        if (err.code === 'ENOENT') {
            await writeAll([]);
            return [];
        }
        throw err;
    }
}

async function writeAll(songs) {
    await fs.mkdir(path.dirname(file), { recursive: true });
    await fs.writeFile(file, JSON.stringify(songs, null, 2));
}

module.exports = { readAll, writeAll };