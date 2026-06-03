const taskManager = require('../core/taskManager');
const { STATUS } = require('../constants');

module.exports = (args) => {
    if (args.length < 2) {
        console.error('Uso: mark <task_id> <estado>');
        console.error('Estados disponibles: todo, in-progress, done');
        return;
    };

    if (!Object.values(STATUS).includes(args[1].toLowerCase())) {
        console.error('Estado no válido. Usa: todo, in-progress, done');
        return;
    };

    const id = parseInt(args[0]);
    const newStatus = args[1].toLowerCase();
    if(isNaN(id)) {
        console.error('Task ID must be a number.');
        return;
    };
    try {
        const updatedTask = taskManager.markTask(id, newStatus);
        console.log(`Tarea ${updatedTask.id} marcada como "${updatedTask.status}"`);
    } catch (error) {
        console.error(error.message);
    };
};