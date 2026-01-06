

export function prepareResponse(success, payload, error, message) {

    return {
        success,
        payload,
        error,
        message
    }

};


export function parseDate(dateString) {
    const [month, day, year] = String(dateString).split('/').map(Number);

    return new Date(year, month - 1, day);
}