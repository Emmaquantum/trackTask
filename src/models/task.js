const { STATUS } = require('../constants');

function createTask(id, description, status = STATUS.TODO) {
    const now = new Date().toISOString();
    return {
        id,
        description,
        status,
        createdAt: now,
        updatedAt: now
    };
};

function isValidStatus(status) {
    return Object.values(STATUS).includes(status);
};

module.exports = { createTask, isValidStatus };