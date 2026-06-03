// Responsabilidad única: solo manejar la entrada/salida del comando "add"
const taskManager = require('../core/taskManager');

module.exports = (args) =>{
    const description = args.join(' ');
    if (!description) return console.log('Please provide a task description.');
    const newTask = taskManager.addTask(description);
    console.log(`Task added: [${newTask.id}] ${newTask.description}`);
};
