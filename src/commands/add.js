// Responsabilidad única: solo manejar la entrada/salida del comando "add"
const taskManager = require('../core/taskManager');

module.exports = (args) => {
  const description = args.join(' ');
  if (!description) return console.log('❌ Debes escribir una descripción.');
  try {
    const newTask = taskManager.addTask(description);
    console.log(`✅ Tarea añadida: [${newTask.id}] ${newTask.description}`);
  } catch (error) {
    console.log(`❌ Error: ${error.message}`);
  }
};
