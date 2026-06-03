const storage = require('./storage');
const { createTask, isValidStatus } = require('../models/task');
const { STATUS } = require('../constants');

//Función de agregar una nueva tarea a través de una descripción, se le asigna un ID automáticamente y se guarda en el JSON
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

//Función de update de tarea a travésde ID y una nueva descripción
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

//Función de eleminación de tarea por ID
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

//Función de marcar una tarea como "done" por ID al status
function markTask(id, newStatus) {
  const tasks = storage.readTasks();
  const taskIndex = tasks.findIndex(t => t.id === id);
  if (taskIndex === -1) throw new Error(`No existe tarea con id ${id}`);

  // Actualizar directamente el objeto dentro del array
  tasks[taskIndex].status = newStatus;
  tasks[taskIndex].updatedAt = new Date().toISOString();
  storage.writeTasks(tasks);
  return tasks[taskIndex];
};

//Función de listar tareas, opcionalmente filtrando por status (todo, in-progress, done)
function listTasks(filterStatus) {
    const tasks = storage.readTasks();
    if (!filterStatus) {
        return tasks;
    }
    if (!isValidStatus(filterStatus)) {
        throw new Error(`Invalid status "${filterStatus}".`);
    }
    return tasks.filter(task => task.status === filterStatus);
};

module.exports = {
  addTask,
  listTasks,
  updateTask,
  deleteTask,
  markTask
};