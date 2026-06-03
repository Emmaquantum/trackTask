const taskManager = require('../core/taskManager');

module.exports = (args) => {
    if (args.length < 2) {
        console.log('Usage: update <task_id> <new_task_description>');
        return;
    }

    const id = parseInt(args[0]);
    if(isNaN(id)) {
        console.log('Task ID must be a number.');
        return;
    }

    const newDescription = args.slice(1).join(' ').trim();
    if (!newDescription) {
        console.log('New task description cannot be empty.');
        return;
    }

    try{
        const updatedTask = taskManager.updateTask(id, newDescription);
        console.log(`Task updated: [${updatedTask.id}] ${updatedTask.description}`);

    } catch (error) {
        console.error('Error updating task:', error.message);
    }
};

