const taskManager = require('../core/taskManager');

module.exports = (args) => {
    // args puede ser [] o ["todo"] o ["in-progress"] o ["done"]
    const filterStatus = args[0];
    const tasks = taskManager.listTasks(filterStatus);

    if (!tasks || tasks.length === 0) {
        if (filterStatus) {
            console.log(`No hay tareas con estado "${filterStatus}"`);
        } else {
            console.log('No hay tareas aún. Agrega una tarea con "Add"');
        }
        return;
    };

    // mostrar cada tarea formateada: [ID] Description (Status)
    console.log(`\n Lista de tareas${filterStatus ? ` (${filterStatus})` : ''}:\n`);
    tasks.forEach(task => {
        const emojiStatus = {
            'todo': 'Pendiente',
            'in-progress': 'En curso',
            'done': '✅ Completada'
        }[task.status] || '';
        console.log(`[${task.id}] ${task.description} ${emojiStatus}`);
        console.log(`📅 Creada: ${new Date(task.createdAt).toLocaleString()}`);
        console.log(`✏️  Actualizada: ${new Date(task.updatedAt).toLocaleString()}\n`);
    });
}