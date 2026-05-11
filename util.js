const keysForContact = {
    firstName: 'string',
    lastName: 'string',
    email: 'string',
    mobile: 'string',
    notes: 'string',
    isFavorite: 'boolean',
};

export function validate(contactObj) {
    for (const [key, type] of Object.entries(keysForContact)) {
                if (!contactObj.hasOwnProperty(key) || !(typeof contactObj[key] === type)) {
                    throw new ApiError(400, 'Body Validation failed!');
                }
            }
}

export class ApiError {
    constructor(statusCode, message) {
        this.statusCode = statusCode;
        this.message = message;
    }
}