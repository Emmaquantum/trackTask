const taskManager = require('../core/taskManager');

module.exports = (args) => {
    if (args.length < 1) {
        console.log('Usage: delete <task_id>');
        return;
    }

    const id = parseInt(args[0]);
    if(isNaN(id)) {
        console.log('Task ID must be a number.');
        return;
    }

    try {
        taskManager.deleteTask(id);
        console.log(`Task with ID ${id} has been deleted.`);
    } catch (error) {
        console.error('Error deleting task:', error.message);
    }
};


