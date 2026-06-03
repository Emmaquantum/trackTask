const storage = require('./storage');
const { createTask } = require('./models/task');
const { STATUS } = require('./constants');

function addTask(description) {
    //Leer tareas desde el JSON
    const tasks = storage.readTasks();

    // Generar un nuevo ID
    const newId = tasks.length > 0 ? Math.max(...tasks.map(t => t.id)) + 1 : 1;

    //Crear objeto de tarea usadando el modelo
    const newTask = createTask(newId, description, STATUS.TODO);

    //Agregar el array y guardar
    tasks.push(newTask)
    storage.writeTasks(tasks);

    return newTask;
};

function updateTask(id, newDescription) {
    const tasks = storage.readTasks();
    const taskIndex = tasks.findIndex(t => t.id === id);
    if (taskIndex === -1) {
        throw new Error(`Task with ID ${id} not found.`);
    }

    tasks[taskIndex].description = newDescription;
    tasks[taskIndex].updatedAt = new Date().toISOString();
    storage.writeTasks(tasks);
    return tasks[taskIndex];
};

function deleteTask(id) {
    const tasks = storage.readTasks();
    const taskIndex = tasks.findIndex(t => t.id === id);
    if (taskIndex === -1) {
        throw new Error(`Task with ID ${id} not found.`);
    }

    const deletedTask = tasks.splice(taskIndex, 1)[0];
    storage.writeTasks(tasks);
    return deletedTask;
};

function markTaskAsDone(id) {
    const tasks = storage.readTasks();
    const taskIndex = tasks.findIndex(t => t.id === id);
    if (taskIndex === -1) {
        throw new Error(`Task with ID ${id} not found.`);
    }

    tasks[taskIndex].status = STATUS.DONE;
    tasks[taskIndex].updatedAt = new Date().toISOString();
    storage.writeTasks(tasks);
    return tasks[taskIndex];
};

modele.exports = {
    addTask,
    updateTask,
    deleteTask,
    markTaskAsDone
};