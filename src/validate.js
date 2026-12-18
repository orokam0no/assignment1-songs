function validate(data, partial = false) {
    const errors = [];
    const clean = {};

    for (const field of ['title', 'artist', 'genre']) {
        if (field in data) {
            if (typeof data[field] !== 'string') {
                errors.push(`${field} must be a string`);
            } else if (field !== 'genre' && !data[field].trim()) {
                errors.push(`${field} cannot be empty`);
            } else {
                clean[field] = data[field];
            }
        } else if (!partial && field !== 'genre') {
            errors.push(`${field} is required`);
        }
    }

    if ('durationSec' in data) {
        if (!Number.isInteger(data.durationSec) || data.durationSec <= 0) {
            errors.push('durationSec must be a positive integer');
        } else {
            clean.durationSec = data.durationSec;
        }
    }

    return { errors, clean };
}

module.exports = { validate };