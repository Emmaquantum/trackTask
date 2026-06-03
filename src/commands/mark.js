const taskManager = require('../core/taskManager');

module.exports = (args) => {
    const id = parseInt(args[0]);
    if(isNaN(id)) {
        console.log('Task ID must be a number.');
        return;
    }

    try {
        taskManager.markTaskAsDone(id);
        console.log(`Task with ID ${id} has been marked as done.`);
    } catch (error) {
        console.error('Error marking task as done:', error.message);
    }
};